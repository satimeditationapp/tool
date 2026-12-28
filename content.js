// All instructions, reflection texts and everyday verses are original adaptations.
// Readings are background references, never the source of attributed quotations.
const sutta='https://www.dhammatalks.org/suttas/';
export const sources = {
 breath:['Mindfulness of Breathing · MN 118',sutta+'MN/MN118.html'],
 mind:['Establishing Mindfulness · MN 10',sutta+'MN/MN10.html'],
 tandem:['In Tandem · AN 4.170',sutta+'AN/AN4_170.html'],
 metta:['Goodwill · Khp 9',sutta+'KN/Khp/khp9.html'],
 brahma:['The Simile of the Cloth · MN 7',sutta+'MN/MN7.html'],
 marks:['The Five · SN 22.59',sutta+'SN/SN22_59.html'],
 zen:['Sōtō Zen · How to do Zazen','https://sotozen.com/eng/zazen/howto/index.html'],
 plum:['Plum Village · The Art of Mindful Living','https://plumvillage.org/mindfulness/mindfulness-practice'],
 verse:['Plum Village · Creating Gathas','https://plumvillage.org/articles/creating-gathas-mindfulness-at-play']
};
export const practices=[
 {
 id:'breath',title:'Mindfulness of breathing',term:'Ānāpānasati',origin:'Early Buddhism',mark:'wind',minutes:10,source:'breath',
 about:'Breathing gives attention a familiar place to return. This short practice starts with recognizing each breath and opens into an awareness of the whole body.',
 steps:['Sit with your hands supported and your shoulders at ease. Let your eyes close or rest on one spot.','Find where breathing feels clearest. It might be the nostrils, the chest or the belly. Let the breath set its own pace.','Follow a breath in and out. Notice whether it is long or short. After a few breaths, include the rest of your body in that awareness.'],
 help:'When you realize you’ve been planning or remembering, notice the very next breath. Each return is part of the practice.',
 thoughts:[
 ['Beginning again','The moment you notice your mind has wandered, you are already here.','How gently can you return to the next breath? Try giving the moment of noticing as much attention as the moment of stillness.'],
 ['Room to breathe','A short breath asks for just as much attention as a long one.','Notice the urge to lengthen or improve a breath. Leave the next one alone and see what the body does.'],
 ['The whole body','Let the breath be a doorway into the feeling of sitting here.','Begin with the movement of your ribs. Widen your attention until you can also feel your hands, your back and the ground beneath you.']]
 },
 {
 id:'calm',title:'Settling the mind',term:'Samatha',origin:'Theravāda',mark:'focus',minutes:15,source:'tandem',
 about:'Samatha cultivates tranquillity and steadiness. Here the practice is to stay with a single familiar sensation, letting attention gather around it.',
 steps:['Settle into a steady, comfortable position. Let the sounds in the room take their place in the background.','Choose one small area where the breath touches the body. Stay with the sensation there as the breath comes and goes.','When attention leaves, relax your face and resume contact with that spot. As the mind settles, try sustaining attention with a little less effort.'],
 help:'If you feel sleepy, open your eyes and sit a little taller. If concentration feels tight, notice the whole breath before returning to one point.',
 thoughts:[
 ['A steady place','Each time you come back to the same small sensation, it grows more familiar.','Choose one point of contact and give it a few uninterrupted breaths. How does steadiness feel in your body?'],
 ['Effort','A steady hand can hold a cup without gripping it.','See how much effort you need to stay with the breath. Loosen your jaw and let your hands soften in your lap.'],
 ['Quiet','Even in a room full of sound, one breath can be easy to find.','Let sounds remain in the room. You can hear them and still feel the breath at the tip of your nose.']]
 },
 {
 id:'insight',title:'Insight meditation',term:'Vipassanā',origin:'Theravāda',mark:'eye',minutes:15,source:'mind',
 about:'Insight practice explores experience as it unfolds. This introduction uses the appearance, change and passing of sensations as a starting point.',
 steps:['Steady yourself with a few breaths. Let the clearest sensation come into focus.','Notice its texture. A warmth might pulse or spread. A sound might grow thin, then disappear.','When another experience takes its place, follow how that one changes. Include the mind’s attraction or resistance when you notice it.'],
 help:'If you start building a theory about what you feel, return to one concrete detail, such as pressure in your feet.',
 thoughts:[
 ['Looking closely','A sound that seems steady has a thousand small changes inside it.','Choose an ordinary sound. What can you hear at the beginning, in the middle and just before it fades?'],
 ['The next moment','Even the feeling of waiting changes from moment to moment.','Where do you feel waiting in your body? Stay with one part of it long enough to notice the first change.'],
 ['Interest','A familiar sensation can still surprise you.','Pick up an object you use every day. Feel where its weight rests and how the pressure moves when you set it down.']]
 },
 {
 id:'sitting',title:'Just sitting',term:'Shikantaza',origin:'Sōtō Zen',mark:'meditate',minutes:15,source:'zen',
 about:'In this introduction to Sōtō Zen, sitting itself is the practice. There is no particular state of mind you need to produce.',
 steps:['Sit upright on a cushion or chair, balanced and supported. Rest your hands together in your lap.','Keep your eyes slightly open, with a gentle downward gaze. Let breathing come and go naturally.','Sit with the whole of what is here. Let thoughts come and go without following them. Whenever you get caught up, return to the posture of sitting.'],
 help:'If you notice yourself waiting for a special experience, feel the weight of sitting again. At the end, move gently before standing.',
 thoughts:[
 ['This seat','For these few minutes, there is nowhere else your sitting needs to lead.','Let the wish for a particular result come and go. Feel the support under you, straighten your back and sit.'],
 ['Stillness','The room can be full of movement while you sit perfectly at home in it.','Let the light, sounds and movements around you share the space of sitting. There is no need to single one out.'],
 ['Posture','Sometimes the way back is as simple as sitting upright again.','With the smallest adjustment, allow your head to balance over your shoulders. Let the effort settle.']]
 },
 {
 id:'kindness',title:'Loving-kindness',term:'Mettā',origin:'Early Buddhism',mark:'heart',minutes:10,source:'metta',
 about:'Mettā is the intention of goodwill. A few simple phrases can help you practise extending that wish to yourself and others.',
 steps:['Begin with yourself or someone for whom affection comes easily. Notice what it is like to hold this person in mind.','Offer a phrase slowly, leaving room between repetitions. Try “May you be safe. May you live with ease.” Adapt the words as needed.','Let the circle widen to someone you barely know, then to beings near and far. Include yourself when you are ready.'],
 help:'Warm feelings may come or go. Returning to the wish itself is enough. You can stay with one easy person for the whole sit.',
 thoughts:[
 ['Goodwill','The stranger who holds the door has a whole life they hope will go well.','Bring to mind someone you passed today. Offer a quiet wish for their well-being, even if you never learn their name.'],
 ['A simple wish','You can offer yourself the same kindness you would offer a tired friend.','Choose words that sound like something you would actually say to a friend. Give yourself a moment to hear them.'],
 ['Widening the circle','One quiet wish can include everyone sharing this room.','Start with a person nearby. Widen the wish to include the people beyond the walls and those you will never meet.']]
 },
 {
 id:'compassion',title:'Compassion',term:'Karuṇā',origin:'Early Buddhism',mark:'meditate',minutes:10,source:'brahma',
 about:'Karuṇā is compassion in the presence of suffering. Here you practise the wish for relief, beginning with a difficulty you can hold gently.',
 steps:['Feel the support of the ground. Bring to mind a person facing a manageable difficulty, or begin with yourself.','Acknowledge what is painful without going into the whole story. Offer the wish “May this burden grow lighter.”','Allow space around the wish. If it feels possible, include others who share a similar difficulty. Finish by feeling your feet.'],
 help:'If the image becomes too vivid, let it go. Open your eyes and take in the room. You can simplify the practice or finish here.',
 thoughts:[
 ['Tenderness','A kind response can begin with a moment of quiet listening.','Before deciding how to help, notice what the other person has actually said. Leave room for one more sentence.'],
 ['A softer response','Pain is hard enough to carry without adding a harsh word.','Listen to the tone you use with yourself when things go wrong. What would a gentler response sound like?'],
 ['Small acts','Sometimes compassion takes the shape of a glass of water.','Consider one ordinary thing you could offer someone today. Include yourself among the people you might care for.']]
 },
 {
 id:'walking',title:'Walking meditation',term:'Mindful steps',origin:'Plum Village',mark:'walk',minutes:10,source:'plum',
 about:'Walking can be a complete practice. Bring awareness to the contact between your feet and the earth, one ordinary step at a time.',
 steps:['Choose a clear, level path away from traffic. Keep your eyes open and put the screen away. Stand for a moment and feel both feet.','Walk at a comfortable pace. Feel the weight shift, one foot lift and the next foot meet the ground.','Allow breathing and walking to find an easy rhythm. At the end of your path, pause, turn and begin again.'],
 help:'If coordinating steps with breathing feels awkward, give your attention to your feet. Keep enough awareness of your surroundings to move safely.',
 thoughts:[
 ['Arrival','For one step, let the place you are going be the ground beneath your foot.','On your next short walk, feel a complete step before thinking about where you are headed.'],
 ['The ground','A long walk is made of the same small gesture, offered to the earth again and again.','Notice how your foot meets the ground. What changes when you put it down a little more gently?'],
 ['Between places','The hallway is as much a part of your day as the rooms it connects.','Take the length of one hallway to feel your steps. Begin again each time you pass through.']]
 },
 {
 id:'mind',title:'Thoughts and emotions',term:'Mindfulness of mind',origin:'Early Buddhist inspiration',mark:'cloud',minutes:10,source:'mind',
 about:'This contemporary exercise draws on mindfulness of the mind. It invites you to recognize a state of mind and observe how it shifts.',
 steps:['Begin with a familiar anchor such as your feet or the movement of breathing.','Notice the state of the mind. If it helps, use a soft label such as “planning”, “restless” or “quiet”.','Feel any sensations that accompany it. Notice when the state changes or fades, then return to your anchor.'],
 help:'If a thought draws you into its story, feel your feet or listen to nearby sounds. Leave the thought alone for a while.',
 thoughts:[
 ['Recognition','There is a little room around a thought when you recognize it as a thought.','Notice something the mind is rehearsing. Name the activity softly, then listen for a sound in the room.'],
 ['Weather','A mood can colour a whole morning and still change before lunch.','Check in with the mind right now. Which parts of the mood are familiar, and which have shifted?'],
 ['Listening inward','Before a feeling has a name, it may have a shape in the body.','See if you can sense its edges, warmth or movement. A moment of simple recognition is enough.']]
 },
 {
 id:'marks',title:'Three characteristics',term:'Anicca · Dukkha · Anattā',origin:'Early Buddhism',mark:'wave',minutes:15,source:'marks',
 about:'Explore impermanence, the strain of clinging and non-self through a simple experience. Use these three perspectives as questions, one at a time.',
 steps:['Impermanence. Choose a pleasant sound or sensation and notice how its intensity changes.','Dukkha. Notice any wish to keep it exactly as it is. What strain arises when you try to hold on to something changing?','Non-self. Can you command the sensation to stay? Notice how conditions shape it. Try letting it pass without treating it as “me” or “mine”.'],
 help:'If this feels abstract, work with one fading sound and just one question. End with the feeling of your feet on the ground.',
 thoughts:[
 ['Change','Notice the last trace of a sound as it gives way to quiet.','What part of the sound were you able to hold on to? Rest for a moment in what you hear next.'],
 ['Holding on','The wish to keep a pleasant moment can become a small tension of its own.','Notice whether your body tightens as something enjoyable ends. What happens if you soften just a little?'],
 ['Conditions','A sound needs so many things to meet before it can be heard.','Think of the bell, the striker, the air and an ear. Listen to the way the sound follows its own course.']]
 }
];
export const prompts=[
  "Feel the next breath wherever it’s clearest.",
  "Let this breath find its own length.",
  "Stay with one small point of contact.",
  "If you’ve wandered, gently settle here again.",
  "Notice what’s changing in this very sensation.",
  "See if you can feel the moment it fades.",
  "Let your gaze rest softly in front of you.",
  "Just sit, letting thoughts come and go.",
  "May I be safe. May I be at ease.",
  "May all beings find a little happiness today.",
  "Bring someone to mind with tenderness.",
  "May you be free from suffering.",
  "Feel the ground meeting the soles of your feet.",
  "Let each step be a place to arrive.",
  "Notice the feeling that’s here right now.",
  "Let that thought pass in its own time.",
  "Notice how this moment is already changing.",
  "Can you let this experience take its own course?"
];
export const pauses=[
 ['breaths','Three mindful breaths','wind',1,'Feel one breath come and go. On the next, let your shoulders settle. With the third, notice your whole body. Rest here for the time that remains.'],
 ['steps','A mindful walk','walk',2,'Find a clear path, keep your eyes open and put the screen away. Feel how your weight shifts with each step. At each turn, pause long enough to feel both feet.'],
 ['kind','A moment of kindness','heart',3,'Bring someone to mind. Silently wish them ease, using words that feel sincere. Offer yourself that same wish. Let a few quiet breaths separate the phrases.'],
 ['listen','Listening to the room','ear',1,'Notice the sound closest to you, then the farthest. Let the whole room be audible at once. Listen as the mix changes.'],
 ['tea','A mindful sip','cup',2,'Hold a drink and notice the weight of the cup. Feel its temperature in your hands. Take a slow sip, notice the taste and wait until it fades.'],
 ['soften','Softening your grip','mindfulness',3,'Feel where your body is supported. Notice your hands, jaw and shoulders. Let each soften at its own pace. Rest in the small changes you can feel.'],
 ['see','A fresh look','eye',1,'Choose one ordinary object nearby. Take in the light on it, the shape of its shadow and one detail you have never noticed before.'],
 ['mindful','Naming a feeling','cloud',2,'Feel your feet on the floor. Name the mood of this moment in a word or two. See where you feel it, then widen your attention to the room.'],
 ['sounds','Watching change','wave',3,'Choose a sound you can hear. Follow it as it rises, shifts and fades. When another sound catches your attention, begin again.']
].map(([id,title,mark,minutes,instruction])=>({id,title,mark,minutes,instruction}));
export const verses=[
 ['Waking up','today','Light reaches the edge of the curtain.\nI feel my body wake.\nMay I meet this day with care.'],
 ['Washing my hands','wave','Water gathers in my palms.\nFor these few breaths,\nmy only task is here.'],
 ['Walking','walk','One foot leaves the ground.\nThe other receives my weight.\nHere I am again.'],
 ['Before eating','bowl','Rain and soil, hands and hours,\nall have found their way to this bowl.\nI take the first bite slowly.'],
 ['Making tea','cup','Steam loosens into the air.\nMy fingers warm around the cup.\nFor now, I have arrived.'],
 ['Opening a door','mindfulness','My hand touches the handle.\nBefore I enter, I pause.\nMay I bring kindness into this room.'],
 ['Before replying','ear','I hear the last of your words.\nI let one breath pass.\nMay my answer leave room for you.'],
 ['Going to sleep','moon','The lamp goes out.\nI lay the unfinished day beside me\nand let my hands fall open.']
];
export const allPractices=[...practices,...pauses];
export const lookup=id=>allPractices.find(p=>p.id===id);

