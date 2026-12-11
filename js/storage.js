// Tavern Table · storage.js
// Where the saves live. Everything that reads or writes saved data goes through `store`, so the rest of the page
// never needs to know whether a save is in this browser or in an account.
//
//   store.load()               → { game, settings }   (game is null when there's no save yet)
//   store.save(game, settings) → writes both (and, when signed in, sends the game to the account a moment later)
//   store.account              → signing in and out (see the end of this file)
//
// There are two saves:
//   game data: party, combat, roll log. This is what goes to an account.
//   settings:  scene, dice skin, custom skin. These belong to this device and stay here.

const store = (() => {
  const GAME_KEY = "tavern-table-v1";            // the original save's name; changing it would lose everyone's saves
  const SETTINGS_KEY = "tavern-table-settings";
  const OWNER_KEY = "tavern-table-owner";        // no longer used; older versions kept it, so signing out still clears it
  const BACKUP_KEY = "tavern-table-backup";      // the game that was replaced at sign-in, so a wrong choice can be undone

  // VERSION goes up by one whenever the saved shape changes, and migrate() upgrades older saves one step at a time.
  const VERSION = 2;
  function migrate(game, settings) {
    if (!game.version) game.version = 1;   // saves from before versioning: same shape, just mark them as version 1
    if (game.version === 1) {              // 1 → 2: the device settings move out of the game data into their own save
      for (const k of ["scene", "skin", "customSkin"]) {
        if (k in game) { if (!(k in settings)) settings[k] = game[k]; delete game[k]; }
      }
      game.version = 2;
    }
    // Next time the shape changes, add a step here: if (game.version === 2) { ...reshape game...; game.version = 3; }
  }

  // A missing or broken save just counts as "no save"; a full or blocked storage never stops the page
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };

  function save(game, settings) {
    game.savedAt = Date.now();             // lets a device tell whether its copy is newer than the account's
    write(GAME_KEY, game);
    write(SETTINGS_KEY, settings);
    if (user) schedulePush(game);
  }

  function load() {
    const raw = read(SETTINGS_KEY);
    const settings = { ...(raw && typeof raw === "object" ? raw : {}), version: VERSION };
    let game = read(GAME_KEY);
    if (!game || !Array.isArray(game.party)) game = null;
    else if (game.version !== VERSION) {
      migrate(game, settings);
      save(game, settings);   // write the upgraded shape straight away
    }
    return { game, settings };
  }

  /* ---------- Accounts (Supabase) ----------
     Only on a real web address (the sign-in email links back to the page, and a file on your computer can't be
     linked to), and only if the Supabase library loaded. Otherwise everything stays on this device, as before. */
  const available = location.protocol !== "file:" && !!window.supabase && typeof SUPABASE_URL === "string";
  const db = available ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
  let user = null;            // the signed-in account, or null
  let pushTimer = null, pending = null;

  // Sending to the account waits a second after the last change, so clicking Damage five times is one upload
  function schedulePush(game) {
    pending = game;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(flush, 1000);
  }
  async function flush() {
    clearTimeout(pushTimer);
    const game = pending; pending = null;
    if (!game || !user) return;
    const { error } = await db.from("saves").upsert({ user_id: user.id, game, updated_at: new Date().toISOString() });
    if (error) console.warn("Tavern Table: couldn't save to your account.", error.message);
  }

  // A game's contents as text, for telling whether two saves hold the same thing. Keys are sorted (the database
  // stores them in its own order), and the save stamp and version are left out. noIds: also leave out ids, to
  // recognise a fresh example game (its ids are new every time).
  function fingerprint(value, noIds = false) {
    if (Array.isArray(value)) return "[" + value.map(v => fingerprint(v, noIds)).join(",") + "]";
    if (value && typeof value === "object") {
      return "{" + Object.keys(value).filter(k => value[k] !== undefined && k !== "savedAt" && k !== "version" && !(noIds && k === "id"))
        .sort().map(k => JSON.stringify(k) + ":" + fingerprint(value[k], noIds)).join(",") + "}";
    }
    return JSON.stringify(value);
  }

  const keepBackup = (game, from) => write(BACKUP_KEY, { game, from, at: Date.now() });

  // Someone just signed in (or came back already signed in). Nothing is sent to the account until its save has
  // been read and, if it differs from this device's, the player has chosen which one to keep.
  //   isSample(game): true for an untouched example game (nothing worth keeping)
  //   choose(cloud, local): asks the player; resolves to "account" or "device"
  // Returns the account's game (already saved on this device too), null to keep this device's game, or false when
  // the account couldn't be reached.
  async function open(account, localGame, { isSample, choose }) {
    // Ask a few times: a database that was asleep can fail its first requests while it wakes up
    let data = null, error = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt) await new Promise(r => setTimeout(r, 1500 * attempt));
      ({ data, error } = await db.from("saves").select("game").eq("user_id", account.id).maybeSingle());
      if (!error) break;
    }
    if (error) {
      // We don't know what the account holds, so nothing is sent to it: `user` stays empty, and this device's game
      // is only saved here. (Sending it anyway could overwrite a real party with whatever is on this screen.)
      console.warn("Tavern Table: couldn't load your account's save.", error.message);
      return false;
    }
    const cloud = data && data.game;
    if (!cloud) {                           // the account has no save yet: this device's game becomes it
      user = account; pending = localGame; await flush();
      return null;
    }
    if (cloud.version !== VERSION) migrate(cloud, {});
    const useAccount = () => { write(GAME_KEY, cloud); user = account; return cloud; };
    // The same game in both places, or only the example on this device: just use the account's
    if (fingerprint(cloud) === fingerprint(localGame) || isSample(localGame)) return useAccount();
    // They differ: the player picks. The one not picked is backed up on this device first.
    if (await choose(cloud, localGame) === "account") {
      keepBackup(localGame, "this device");
      return useAccount();
    }
    keepBackup(cloud, "your account");
    user = account; pending = localGame; await flush();
    return null;
  }

  // The game replaced at sign-in ({ game, from, at }), or null
  const backup = () => { const b = read(BACKUP_KEY); return b && b.game && Array.isArray(b.game.party) ? b : null; };
  // Brings the backed-up game back in place of `current` (which becomes the backup, so it can be swapped back again)
  function restoreBackup(current) {
    const b = backup();
    if (!b) return null;
    keepBackup(current, "before you brought the backup back");
    return b.game;
  }

  async function signOut() {
    if (pending) await flush();             // don't lose the last few seconds of changes
    await db.auth.signOut();
    user = null;
    localStorage.removeItem(OWNER_KEY);
    localStorage.removeItem(GAME_KEY);      // the account's game doesn't stay behind on a shared computer
    localStorage.removeItem(BACKUP_KEY);    // nor does a backup of it
  }

  const account = {
    available,
    // Emails a sign-in link that brings the player back to this page, signed in. No passwords anywhere.
    sendLink: email => db.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } }),
    open,
    signOut,
    backup,
    restoreBackup,
    fingerprint,
    // fn(user or null) runs on page load and whenever someone signs in or out
    onChange(fn) {
      if (!db) return fn(null);
      let lastId = "not yet";
      db.auth.onAuthStateChange((event, session) => {
        const u = session ? session.user : null, id = u ? u.id : null;
        if (id === lastId) return;          // token refreshes and repeat events: nothing new
        lastId = id;
        if (!u) user = null;                // signed out (here, in another tab, or the sign-in expired)
        setTimeout(() => fn(u), 0);         // Supabase asks that other calls wait until after this callback
      });
    },
  };

  return { VERSION, load, save, account };
})();
