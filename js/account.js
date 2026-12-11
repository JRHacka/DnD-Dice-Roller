// Tavern Table · account.js
// The Sign in button and its box. The real work (talking to Supabase, deciding which save to use) is in js/storage.js.

(() => {
  const acc = store.account;
  if (!acc.available) return;   // opened straight from a file, or the Supabase library didn't load: no accounts here
  const btn = $("accountBtn"), menu = $("accountMenu"), msg = $("accountMsg");
  btn.hidden = false;
  btn.onclick = () => { msg.textContent = ""; menu.showModal(); };
  $("accountDone").onclick = () => menu.close();

  $("signInForm").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("signInEmail").value.trim(), send = $("signInSend");
    send.disabled = true; msg.textContent = "Sending…";
    const { error } = await acc.sendLink(email);
    send.disabled = false;
    msg.textContent = error ? `Couldn't send the link: ${error.message}`
                            : `Check ${email} for a sign-in link. It opens this page, signed in.`;
  });

  $("signOutBtn").onclick = async () => {
    await acc.signOut();
    state = exampleGame(); save();          // a fresh table: the account's party doesn't stay on this computer
    renderParty(); renderLog();
    msg.textContent = "Signed out. Your party is safe in your account for next time.";
  };

  // A short description of a saved game, for the choice at sign-in and the backup: who's in it and when it was saved
  function describe(game) {
    const names = game.party.map(p => p.name), shown = names.slice(0, 4).join(", ");
    const who = names.length ? shown + (names.length > 4 ? ` and ${names.length - 4} more` : "") : "nobody yet";
    const rolls = (game.log || []).length;
    const when = game.savedAt ? new Date(game.savedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "an unknown time";
    return `${who} · ${rolls} roll${rolls === 1 ? "" : "s"} in the log · saved ${when}`;
  }

  // An untouched example game has nothing worth keeping, so signing in just loads the account's party over it
  const isSample = game => acc.fingerprint(game, true) === acc.fingerprint(exampleGame(), true);

  // Asks which party to keep. The dialog can't be dismissed (Escape does nothing): nothing syncs until a choice is made.
  const choice = $("syncChoice");
  choice.addEventListener("cancel", e => e.preventDefault());
  function choose(cloud, local) {
    $("syncAccountInfo").textContent = describe(cloud);
    $("syncDeviceInfo").textContent = describe(local);
    if (menu.open) menu.close();
    choice.showModal();
    return new Promise(resolve => {
      $("syncAccount").onclick = () => { choice.close(); resolve("account"); };
      $("syncDevice").onclick = () => { choice.close(); resolve("device"); };
    });
  }

  // The party replaced at sign-in, if there is one, with a button to bring it back
  function showBackup() {
    const b = acc.backup();
    $("restoreBox").hidden = !b;
    if (b) $("restoreInfo").textContent = `Replaced when you signed in (from ${b.from}): ${describe(b.game)}`;
  }
  $("restoreBtn").onclick = () => {
    const game = acc.restoreBackup(state);
    if (!game) return;
    state = game; save();                   // saved here and sent to the account; the party it replaced is now the backup
    renderParty(); renderLog(); showBackup();
    msg.textContent = "Brought back. The party it replaced is kept as the backup, in case you want to swap again.";
  };

  function show(user) {                     // textContent, never innerHTML: an email address is text from outside
    btn.textContent = user ? "👤 " + (user.email || "Account").split("@")[0] : "👤 Sign in";
    $("signInForm").hidden = !!user;
    $("signedIn").hidden = !user;
    $("signedInEmail").textContent = user ? user.email : "";
    showBackup();
  }

  // On page load, and whenever someone signs in or out
  acc.onChange(async user => {
    show(user);
    if (!user) return;
    // the account's game, null to keep this device's, or false if the account couldn't be reached
    const game = await acc.open(user, state, { isSample, choose });
    showBackup();
    if (game === false) {                   // nothing is sent to the account until a reload reaches it
      btn.textContent += " ⚠️";
      msg.textContent = "Couldn't reach your account, so changes are only saved on this device for now. Reload the page to try again.";
      return;
    }
    if (game) { state = game; renderParty(); renderLog(); }
  });
})();
