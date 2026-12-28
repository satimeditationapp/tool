// Practice guides, prompts and reflections are short original adaptations.
// The supplied editions are cited by PDF page. Only the walking guide links out.
const sona='Meditations on Breath & Loving-Kindness';
export const sources={
 breath:{author:'Ajahn Sona',title:sona,pages:'PDF pp. 3–10'},
 kindness:{author:'Ajahn Sona',title:sona,pages:'PDF pp. 12–25'},
 walking:{author:'Wat Pa Tam Wua',title:'Theravada Walking Meditation: A Practical Cankama Guide',url:'https://www.wattamwua.com/blog/theravada-walking-meditation/'},
 satipatthana:{author:'Bhikkhu Anālayo',title:'Satipaṭṭhāna Meditation: A Practice Guide',pages:'Introduction and chapters I–II, PDF pp. 1–41'}
};

export const practices=[
 {
 id:'breath',title:'Mindfulness of breathing',term:'Ānāpānasati',mark:'wind',minutes:10,
 about:'Let the breath come and go by itself. Keep your attention where the air touches you.',
 steps:[
  ['Feel the air','Notice the coolness just inside your nostrils as you breathe in and the warmth as you breathe out. If you breathe through your mouth, feel the air at your lip.'],
  ['Notice the length','Is this in-breath long or short? How about the out-breath? Let each take its own time.'],
  ['Stay at one point','Rest your attention at the point of contact. From there, feel the beginning, middle and end of each in-breath and out-breath.'],
  ['Rest and observe','The touch may grow faint and still. Rest there. As attention steadies, notice how sensations pass and let them go.']
 ],
 help:'If you drift away, begin again with the next touch of air. Keep just enough effort to stay alert and relaxed.',
 thoughts:[
  ['At the entrance','Where does this breath first touch you?','Feel one small patch of coolness inside the nose. Stay there as the air warms and flows out.'],
  ['Time enough','Even a very short breath has a beginning, a middle and an end.','See if attention can stay with one ordinary exhalation all the way to its end.'],
  ['A natural rhythm','The next breath may be shorter than the last.','Notice any impulse to lengthen it. For one breath, let the body decide.'],
  ['Beginning again','The next touch of air is a place to begin again.','When a plan draws you away, take a moment to recognize that. Feel the breath where you last felt it.'],
  ['Steady attention','A quiet breath can ask for a very light touch.','Soften your effort a little. Can you still feel the air clearly at the nostrils?'],
  ['As the breath settles','Sometimes the movement of air feels almost still.','If you feel a soft pressure at the nose, stay with it. There is no special sensation to produce.'],
  ['Letting go','Can you hold on to the coolness of an in-breath?','Feel how it changes on its own. Notice whether knowing this makes it easier to let the breath end.']
 ]
 },
 {
 id:'kindness',title:'Loving-kindness',term:'Mettā',mark:'heart',minutes:10,
 about:'Mettā is a deep friendliness you can cultivate. Honest, gentle speech and a contented way of living help it grow.',
 steps:[
  ['Settle','Set aside your tasks for a few minutes. Let the mind grow quiet.'],
  ['Evoke care','Begin with yourself or someone easy to love. You might recall the care of a mother protecting her only child.'],
  ['Offer goodwill','Silently wish, “May you be safe, happy and at ease.” Pause to feel the intention behind the words. Include yourself, too.'],
  ['Widen the wish','Extend the wish to those near and far, seen and unseen. Let kindness spread above, below and all around you, to every living being.']
 ],
 help:'Use whatever words or image awaken genuine friendliness. Renew the wish as you walk, work or lie down.',
 thoughts:[
  ['A friendly voice','How would you say these words to someone you love?','Try offering yourself the very same wish, in that same tone of voice.'],
  ['Making room','For a moment, let what you have be enough.','Leave one unfinished task alone for a minute. Notice whether there is room for a kind thought.'],
  ['Someone passing by','A stranger has a whole life they hope will go well.','Recall someone you saw briefly today. Wish them safety as they go about their day.'],
  ['The sound of goodwill','Kindness can be heard in the way a true thing is said.','Before replying, consider which words would be both honest and helpful.'],
  ['A familiar face','Whose face brings a little softness to mind?','Let that person come to mind. Stay with the wish for their well-being, then include someone you barely know.'],
  ['Without a boundary','How far does a wish for safety reach?','Include everyone in this room, then those beyond the walls. Let the wish extend in every direction.'],
  ['At the end of the day','The last thought of the day can be a wish for peace.','As you lie down, wish yourself a peaceful night. Extend the wish to others who are still awake.']
 ]
 },
 {
 id:'walking',title:'Walking meditation',term:'Caṅkama',mark:'walk',minutes:10,
 about:'Walk back and forth on a clear, level path. Keep your eyes open and your gaze softly ahead.',
 steps:[
  ['Stand and settle','Feel both feet on the ground. Choose one focus for the walk. You might feel the whole body moving, notice foot contact, or silently repeat “Bud” and “dho” on alternate steps.'],
  ['Begin deliberately','Notice the intention to move, the shift of weight and the first step. Choose a pace that keeps you balanced and alert.'],
  ['Stay with the walk','When attention wanders, return to your chosen focus with the next step. As you settle, notice how pressure or intention changes.'],
  ['Include the turn','Stop at the end of the path. Feel yourself standing. Notice the intention to turn. Turn in small steps. Find your balance before walking back.']
 ],
 help:'Finish standing quietly. How do the body and mind feel now?',
 thoughts:[
  ['Before the first step','Can you feel the wish to move before the foot lifts?','Stand on a clear path. Notice the impulse to begin and the first shift of weight.'],
  ['A steady pace','What pace helps you stay awake to this step?','If you feel sleepy, try walking a little faster. If you feel rushed, ease the pace for one length.'],
  ['A small turning','The turn belongs to the walk.','At the end of the path, pause. Feel the movements of turning before you start the next length.'],
  ['One point of contact','The ground feels different as your weight moves across one foot.','Notice where pressure first appears and where it fades. Keep your gaze on the path.'],
  ['Coming back','Finding yourself halfway down the path is a chance to begin again.','As soon as you realize you have been thinking, reconnect with your chosen anchor on the next step.'],
  ['The far end','Sometimes the mind reaches the turn before the body does.','Recognize the urge to hurry. Stay with the foot that is meeting the ground now.'],
  ['Standing still','What remains of the walk when the feet are still?','At the end of a length, feel the body come to balance. Notice the state of the mind as you stand.']
 ]
 },
 {
 id:'satipatthana',title:'Satipaṭṭhāna',term:'Four foundations of mindfulness',mark:'mindfulness',minutes:15,
 about:'Feel your whole body in its present posture. Keep this broad awareness as you explore the four foundations, learning the seven contemplations one at a time.',
 steps:[
  ['Body','Consider the body’s parts, from skin to bone. Notice qualities of the elements, such as warmth and solidity. Contemplate death by noticing how life depends on the next breath.'],
  ['Feelings','Is the present experience pleasant, unpleasant or neutral? Notice when its tone changes.'],
  ['Mind','What is the state of the mind that knows this feeling? Notice, for example, whether it is restless or settled.'],
  ['Dhammas','Notice hindrances such as ill will. What helps them fade? Cultivate the factors of awakening, beginning with mindfulness.']
 ],
 help:'Recognize these patterns in yourself and others. Then rest in whole-body awareness, letting experience arise and pass without holding on.',
 thoughts:[
  ['The whole body','One point of contact can bring the whole body to mind.','Feel where the hands rest. Let that awareness widen until it includes the whole posture.'],
  ['Shared elements','The warmth in these hands also belongs to the world outside.','Feel the warmth of the hands around a cup. What separates the warmth of the cup from that of the hands?'],
  ['A fragile life','This life depends on something as ordinary as the next breath.','Feel the body breathing for a few moments. What seems worth your attention today?'],
  ['Feeling tone','Even a moment that seems unremarkable has a feeling tone.','As you sit, notice whether contact with the chair feels pleasant, unpleasant or neutral. Does it stay that way?'],
  ['Knowing the mind','What is the mind like as you read these words?','Recognize its present state. If it changes before the next breath, notice that too.'],
  ['A passing hindrance','Sometimes we notice restlessness only after it has gone.','Recognizing its absence tells you something about change. Feel the body sitting here now.'],
  ['An open awareness','A sound can come and go while the whole body stays in awareness.','Let sounds, sensations and thoughts appear in their own time. See if one can pass without following it.']
 ]
 }
];

export const prompts={
  "breath": [
    "Feel the breath where it touches your nostrils.",
    "Stay with each breath, from beginning to end.",
    "Notice how the touch of the breath changes."
  ],
  "kindness": [
    "Let a familiar face bring a sense of friendliness.",
    "May you be safe, happy, and at ease.",
    "Let this goodwill reach all beings, in every direction."
  ],
  "walking": [
    "Feel the intention to move, then the first step.",
    "If the mind has wandered, return with the next step.",
    "At the end of the path, pause before turning."
  ],
  "satipatthana": [
    "Feel the whole body, just as it is.",
    "Is this feeling pleasant, unpleasant, or neutral?",
    "Notice what comes and goes, without holding on."
  ]
};
export const cueFile=(key,n=0)=>key+'-'+(n%prompts[key].length+1);

// These everyday exercises are brief applications of the same four practices.
export const pauses=[
 ['breaths','Three mindful breaths','wind',1,'breath','Feel the air at the nostrils. On the next breath, notice its length. On the third, stay with the touch of air from beginning to end. Continue naturally.'],
 ['steps','A mindful walk','walk',2,'walking','Choose a clear, level path and keep your eyes open. Feel your feet as you walk. At each end, stop, turn carefully and find your balance before going back.'],
 ['kind','A moment of kindness','heart',3,'kindness','Bring someone to mind whose happiness matters to you. Wish them safety and ease. Include yourself, then extend the wish to someone you barely know.'],
 ['listen','Listening to the room','ear',1,'satipatthana','Feel your whole body sitting here. Let sounds enter awareness. Notice a sound that was present a moment ago and has now gone.'],
 ['tea','A mindful sip','cup',2,'satipatthana','Feel your hand around the cup. With the next sip, notice whether the taste is pleasant, unpleasant or neutral. What happens to that feeling after you swallow?'],
 ['soften','Softening your grip','mindfulness',3,'breath','Let the breath take its own course. Feel it at the entrance to the nose. If you tense up, soften the effort while keeping the touch of air clear.'],
 ['see','A fresh look','eye',1,'kindness','Recall someone you often see but barely know. Consider their wish to be happy. Offer them a few moments of genuine goodwill.'],
 ['mindful','Naming a feeling','cloud',2,'satipatthana','Feel the whole body. Notice the tone of an experience, then the state of mind that knows it. Can you see either change without trying to change it?'],
 ['sounds','Watching change','wave',3,'satipatthana','Let the mind rest with the whole body. Open to a sound, a thought or a sensation. Notice when it has passed. Let whatever comes next be known.']
].map(([id,title,mark,minutes,practice,instruction])=>({id,title,mark,minutes,practice,instruction}));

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

// Preserve original numeric bookmark IDs and old session names for existing records.
// Archived text is accessible only through the user's existing bookmarks.
const oldReflections=[
 ["Beginning again","The moment you notice your mind has wandered, you are already here.","How gently can you return to the next breath? Try giving the moment of noticing as much attention as the moment of stillness."],
 ["Room to breathe","A short breath asks for just as much attention as a long one.","Notice the urge to lengthen or improve a breath. Leave the next one alone and see what the body does."],
 ["The whole body","Let the breath be a doorway into the feeling of sitting here.","Begin with the movement of your ribs. Widen your attention until you can also feel your hands, your back and the ground beneath you."],
 ["A steady place","Each time you come back to the same small sensation, it grows more familiar.","Choose one point of contact and give it a few uninterrupted breaths. How does steadiness feel in your body?"],
 ["Effort","A steady hand can hold a cup without gripping it.","See how much effort you need to stay with the breath. Loosen your jaw and let your hands soften in your lap."],
 ["Quiet","Even in a room full of sound, one breath can be easy to find.","Let sounds remain in the room. You can hear them and still feel the breath at the tip of your nose."],
 ["Looking closely","A sound that seems steady has a thousand small changes inside it.","Choose an ordinary sound. What can you hear at the beginning, in the middle and just before it fades?"],
 ["The next moment","Even the feeling of waiting changes from moment to moment.","Where do you feel waiting in your body? Stay with one part of it long enough to notice the first change."],
 ["Interest","A familiar sensation can still surprise you.","Pick up an object you use every day. Feel where its weight rests and how the pressure moves when you set it down."],
 ["This seat","For these few minutes, there is nowhere else your sitting needs to lead.","Let the wish for a particular result come and go. Feel the support under you, straighten your back and sit."],
 ["Stillness","The room can be full of movement while you sit perfectly at home in it.","Let the light, sounds and movements around you share the space of sitting. There is no need to single one out."],
 ["Posture","Sometimes the way back is as simple as sitting upright again.","With the smallest adjustment, allow your head to balance over your shoulders. Let the effort settle."],
 ["Goodwill","The stranger who holds the door has a whole life they hope will go well.","Bring to mind someone you passed today. Offer a quiet wish for their well-being, even if you never learn their name."],
 ["A simple wish","You can offer yourself the same kindness you would offer a tired friend.","Choose words that sound like something you would actually say to a friend. Give yourself a moment to hear them."],
 ["Widening the circle","One quiet wish can include everyone sharing this room.","Start with a person nearby. Widen the wish to include the people beyond the walls and those you will never meet."],
 ["Tenderness","A kind response can begin with a moment of quiet listening.","Before deciding how to help, notice what the other person has actually said. Leave room for one more sentence."],
 ["A softer response","Pain is hard enough to carry without adding a harsh word.","Listen to the tone you use with yourself when things go wrong. What would a gentler response sound like?"],
 ["Small acts","Sometimes compassion takes the shape of a glass of water.","Consider one ordinary thing you could offer someone today. Include yourself among the people you might care for."],
 ["Arrival","For one step, let the place you are going be the ground beneath your foot.","On your next short walk, feel a complete step before thinking about where you are headed."],
 ["The ground","A long walk is made of the same small gesture, offered to the earth again and again.","Notice how your foot meets the ground. What changes when you put it down a little more gently?"],
 ["Between places","The hallway is as much a part of your day as the rooms it connects.","Take the length of one hallway to feel your steps. Begin again each time you pass through."],
 ["Recognition","There is a little room around a thought when you recognize it as a thought.","Notice something the mind is rehearsing. Name the activity softly, then listen for a sound in the room."],
 ["Weather","A mood can colour a whole morning and still change before lunch.","Check in with the mind right now. Which parts of the mood are familiar, and which have shifted?"],
 ["Listening inward","Before a feeling has a name, it may have a shape in the body.","See if you can sense its edges, warmth or movement. A moment of simple recognition is enough."],
 ["Change","Notice the last trace of a sound as it gives way to quiet.","What part of the sound were you able to hold on to? Rest for a moment in what you hear next."],
 ["Holding on","The wish to keep a pleasant moment can become a small tension of its own.","Notice whether your body tightens as something enjoyable ends. What happens if you soften just a little?"],
 ["Conditions","A sound needs so many things to meet before it can be heard.","Think of the bell, the striker, the air and an ear. Listen to the way the sound follows its own course."]
];
export const reflections=[
 ...oldReflections.map(text=>({text})),
 ...practices.flatMap(practice=>practice.thoughts.map(text=>({text,practice})))
];
export const reflectionKey=(p,i)=>reflections.findIndex(r=>r.practice===p&&r.text===p.thoughts[i]);
export const archived=[
 ['calm','Settling the mind','focus'],['insight','Insight meditation','eye'],['sitting','Just sitting','meditate'],
 ['compassion','Compassion','meditate'],['mind','Thoughts and emotions','cloud'],['marks','Three characteristics','wave']
].map(([id,title,mark])=>({id,title,mark,retired:true}));
export const allPractices=[...practices,...pauses];
export const lookup=id=>allPractices.find(p=>p.id===id);
export const historyItem=id=>lookup(id)||archived.find(p=>p.id===id);
