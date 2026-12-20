// Plugin by Endy



let handler = async (m, { conn, isOwner }) => {
  if (m.fromMe) return;
  if (!isOwner) return;


  const groupMetadata = await conn.groupMetadata(m.chat);
  const participant = groupMetadata.participants.find(p =>
    [p.id, p.jid, p.lid, p.phoneNumber]
      .filter(Boolean)
      .some(jid => conn.decodeJid(jid) === conn.decodeJid(m.sender))
  );
  const isAdmin = participant && (participant.admin === 'admin' || participant.admin === 'superadmin');

  if (isAdmin) return m.reply('Sei già admin, cosa vuoi di più? 👑');

  try {
    await conn.groupParticipantsUpdate(m.chat, [m.sender], "promote");
    await m.reply('✅ Promosso ad admin! Ora sei un Dio 🔱');
  } catch (error) {
    console.error('[ERRORE] Errore in godmode:', error);
    await m.reply('coglione non sai fare nulla e vuoi diventare Dio 😂');
  }
};

handler.command = /^god$/i;
handler.help = ['god'];
handler.tags = ['owner']
handler.owner = true;
handler.group = true;
handler.botAdmin = true;
export default handler;
