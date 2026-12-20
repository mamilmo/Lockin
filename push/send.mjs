// LOCKIN · envoi des notifications (by ismaboi.exe)
import webpush from 'web-push';
const {VAPID_PUBLIC,VAPID_PRIVATE,PUSH_SUBSCRIPTION,SLOT}=process.env;
if(!VAPID_PUBLIC||!VAPID_PRIVATE||!PUSH_SUBSCRIPTION){console.error('Secrets manquants : VAPID_PUBLIC, VAPID_PRIVATE, PUSH_SUBSCRIPTION');process.exit(1)}
webpush.setVapidDetails('mailto:lockin@users.noreply.github.com',VAPID_PUBLIC,VAPID_PRIVATE);
const MATIN=[
 "Nouvelle journée, frérot. Pas besoin d'être motivé, juste de commencer. Coche ta première quête.",
 "Le boss de la semaine t'attend. Chaque quête lui fait mal. Va lui mettre la première.",
 "Hier c'est fini. Aujourd'hui on construit. Une quête, maintenant.",
 "Le toi de dans 6 mois te regarde. Donne-lui une raison d'être fier.",
 "Personne va le faire à ta place. Mais je suis là. Go.",
 "Discipline > motivation. Ouvre LOCKIN, choisis la quête la plus simple, fais-la.",
 "Ton perso a besoin d'XP. Et toi aussi. On lock in."
];
const SOIR=[
 "Bilan avant minuit, frérot. 1 minute. Sinon −20 PV et ta série saute.",
 "Il te reste une heure. Quêtes manquantes + bilan, on sécurise la journée.",
 "Avant de dormir : ton bilan. Note, clean, énergie. Je t'attends.",
 "Dernière ligne droite. Valide ta journée, ton perso compte sur toi.",
 "Fais le point avant minuit. Même une journée moyenne mérite son bilan."
];
const now=new Date(),day=Math.floor(now/864e5);
const slot=SLOT||(now.getUTCHours()<16?'matin':'soir');
const list=slot==='matin'?MATIN:SOIR;
const body=list[day%list.length];
const payload=JSON.stringify({title:slot==='matin'?'LOCKIN · SYSTEM':'LOCKIN · BILAN',body,tag:'lockin-'+slot,url:'./'});
try{
  const r=await webpush.sendNotification(JSON.parse(PUSH_SUBSCRIPTION),payload,{TTL:3600,urgency:'high'});
  console.log('Notification envoyée',r.statusCode,'·',slot,'·',body);
}catch(e){
  console.error('Échec',e.statusCode||'',e.body||e.message);
  if(e.statusCode===404||e.statusCode===410)console.error('La clé de notifications a expiré : rouvre LOCKIN › Stats › Notifications, recopie la clé et remplace le secret PUSH_SUBSCRIPTION.');
  process.exit(1);
}
