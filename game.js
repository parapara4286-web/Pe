/* ============================================================
   The Lantern — a late-night romance
   A cozy, non-explicit visual novel. All characters are adults.
   ============================================================ */
'use strict';

(function () {
  /* ---------------- tiny helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  const SAVE_KEY = 'lantern.save.v1';
  const ENDINGS_KEY = 'lantern.endings.v1';
  const SOUND_KEY = 'lantern.sound.v1';

  const store = {
    get(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
    },
    del(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } }
  };

  /* ---------------- content: cast ---------------- */
  const beat = (who, text, ...choices) => ({ who, text, choices });
  const pick = (label, pts, replyWho, replyText) => ({ label, pts, reply: { who: replyWho, text: replyText } });

  const CAST = {
    mara: {
      name: 'Mara Voss',
      first: 'Mara',
      age: 29,
      role: 'Jazz pianist · the Blue Room',
      blurb: 'Midnight, black coffee, one dog-eared book.',
      palette: { a: '#e9b878', b: '#7a4326', light: '#ffe6bf' },
      nights: [
        [
          beat('narrator',
            `At 12:04 the bell rings once, politely. Mara Voss comes in with rain in her hair and a paperback held upside down.`,
            pick(`"That book reads better the other way up."`, { s: 2 }, 'mara',
              `"It's a test," she says, not looking up. "For people who pay attention." A pause. "You passed."`),
            pick(`Set a black coffee on the counter before she asks.`, { w: 2 }, 'mara',
              `She looks at the cup, then at you. "I didn't order this." She drinks it anyway. Something in her shoulders comes down half an inch.`),
            pick(`Say nothing. Shelve the returns beside her.`, { d: 2 }, 'narrator',
              `She watches you work for a while. When you glance over, she's already pretending she wasn't.`)
          ),
          beat('mara',
            `"You're the new night keeper." She turns a page she hasn't read. "Why would anyone want this shift?"`,
            pick(`"The quiet. The city stops performing."`, { d: 2 }, 'mara',
              `"Most people say the pay." She taps the book against her palm. "There isn't any pay."`),
            pick(`"Honestly? The company."`, { w: 1, s: 1 }, 'mara',
              `The corner of her mouth moves. "Careful. Regulars are a bad habit."`),
            pick(`"The espresso machine and I are in love."`, { s: 2 }, 'mara',
              `She laughs — one surprised, unguarded note — then looks mildly annoyed at herself for it.`)
          )
        ],
        [
          beat('narrator',
            `Two a.m. The shop is empty except for the two of you and the upright piano nobody plays. Mara sits down at it, plays four bars, and stops with her hands still on the keys.`,
            pick(`Sit on the bench beside her, close enough that your sleeves touch.`, { s: 2 }, 'mara',
              `She doesn't move away. Her hands find the keys again, slower, like she's playing for one person now.`),
            pick(`Hum the next note, quietly, and let her take it from there.`, { w: 2 }, 'mara',
              `She picks it up and weaves it in. "You're not supposed to be able to do that," she murmurs.`),
            pick(`Ask what the song is called.`, { d: 2 }, 'mara',
              `"It doesn't have a name." A beat. "It's been un-named for eleven months."`)
          ),
          beat('mara',
            `"I haven't finished anything since I stopped touring." She says it to the piano, not to you. "Eleven months of half-songs. I sit down and I can't—" She stops.`,
            pick(`"Then play badly. I'll listen to all of it."`, { w: 2 }, 'narrator',
              `She plays badly. It's the best thing you've heard all year.`),
            pick(`"What scared you off?"`, { d: 2 }, 'mara',
              `A long silence. "The version of me who could do it," she says. "I keep waiting for her to come back."`),
            pick(`"Write one about this place. Two chords. That's all I'm asking."`, { s: 2 }, 'mara',
              `She looks around the shop — the lamps, the rain, you. Then she plays two chords. Then two more.`)
          )
        ],
        [
          beat('mara',
            `She's late. 12:40. "Close early," she says, before she's even through the door. "Walk with me. Just to the bridge."`,
            pick(`"The Lantern never closes." You flip the sign anyway.`, { s: 2 }, 'mara',
              `"Show-off," she says, pleased, and holds the door.`),
            pick(`"Only if you tell me why the bridge."`, { d: 2 }, 'mara',
              `"Because it's where I go when I can't say things out loud." She meets your eyes. "Tonight I'd like to try saying them."`),
            pick(`"Ten minutes. Then I'm locking you out."`, { w: 2 }, 'mara',
              `"Ten minutes," she agrees — and then takes the long way.`)
          ),
          beat('narrator',
            `The bridge is empty and the river is doing its slow, dark work below. Rain beads on the railing. Mara stops in the middle of it. "I don't do this," she says. "The late-night thing. The walking thing. The—" She gestures vaguely at you.`,
            pick(`Take her hand.`, { s: 2 }, 'narrator',
              `Her fingers are cold and steady. She looks down at your hands like they're a chord she's trying to name.`),
            pick(`"Then don't. I'll just be here."`, { w: 2 }, 'mara',
              `She exhales. "That's the problem," she says, but she's smiling. "You keep being here."`),
            pick(`"What are you afraid I'll see?"`, { d: 2 }, 'mara',
              `"Everything," she says. "And that you'll be kind about it."`)
          ),
          beat('mara',
            `"The Blue Room offered me a tour. Six months, starting Monday." She watches the water. "Should I go?"`,
            pick(`"Yes. And I'll be at the door when you get back."`, { w: 2 }, 'mara',
              `She turns to look at you properly, the way she looks at music. "You'd wait six months?" "I'd wait," you say.`),
            pick(`"Only if you play me the last song first."`, { s: 2 }, 'mara',
              `She laughs, wet-eyed. "You're impossible." She pulls you by the sleeve back toward the shop. "Come on. It needs an audience."`),
            pick(`"You already know. I just wanted to hear you say it."`, { d: 2 }, 'mara',
              `"...Yeah," she says, quiet. "I know." And for once she doesn't hide the wanting.`)
          )
        ]
      ],
      finale: [
        beat('narrator',
          `The Lantern closes for repairs at the end of the week. Odile's Festival of Small Things is tonight: one lamp, one table, whoever shows up. Mara is standing under the lamp with two cups of coffee and no book.`,
          pick(`"You brought coffee. You don't drink coffee."`, { s: 2 }, 'mara',
            `"I'm expanding," she says. "Trying new things. It's horrible. Drink it."`),
          pick(`"You came."`, { w: 2 }, 'mara',
            `"I came," she says, as if it's an admission and a promise at the same time.`),
          pick(`"No book tonight?"`, { d: 2 }, 'mara',
            `"I finished it," she says. "I wanted to be somewhere I wasn't reading."`)
        ),
        beat('mara',
          `"Six months is a long time," she says. "Say something true."`,
          pick(`"I want the six months. And the six after that."`, { w: 2 }, 'mara',
            `She looks at you for a long moment. "That's not a small thing to want." "I know," you say. "I'm not being small about it."`),
          pick(`"Kiss me before you go. For the road."`, { s: 2 }, 'mara',
            `She sets the coffee down very carefully, as if it might spill something other than coffee. "For the road," she agrees, and closes the distance.`),
          pick(`"I'm not afraid of the distance. I'm afraid of you shrinking."`, { d: 2 }, 'mara',
            `She flinches — then nods, slowly. "You see me," she says. "That's the terrifying part. That's the good part."`)
        )
      ],
      endings: {
        warm: {
          title: 'Hearth',
          prose: [
            `She takes the tour. You wait. Six months of postcards, of voice notes recorded in green rooms, of her playing two chords down the phone and asking, "Does this sound like anything?"`,
            `She comes back on a Tuesday without telling you, and finds you closing up. The first thing she does is sit at the piano. The second is look at you. "I wrote the rest," she says. You turn the sign. The Lantern keeps its light on late.`
          ]
        },
        spark: {
          title: 'Wildfire',
          prose: [
            `She kisses you under the lamp with the coffee going cold in your hands, and then she goes — because she has to, because you told her to. The tour is six months. The letters are daily.`,
            `She comes home in spring and plays a sold-out set at the Blue Room. The last song is the one that never had a name. You're at the front; she finds you in the dark and plays it at you.`
          ]
        },
        depth: {
          title: 'Tide',
          prose: [
            `She doesn't go. Not right away. First she sits on the bridge with you every Thursday and says the things she can't say anywhere else, and you let her be slow.`,
            `By spring she's writing again — small, unshowy pieces, one of them named after a bookshop. She plays it for you once, at closing, and never again. Some things aren't for audiences.`
          ]
        },
        almost: {
          title: 'One More Song',
          prose: [
            `She goes on tour. You don't promise anything, and neither does she, and that's the honest shape of it. Still — she sends postcards, and you read them twice.`,
            `Some nights, near closing, you think you hear four bars of piano from the empty shop. You never go to check. You're afraid the bench will be empty. You're more afraid it won't be.`
          ]
        },
        friend: {
          title: 'Same Table, Same Time',
          prose: [
            `She keeps coming in at midnight. You keep having her coffee ready. Neither of you says the thing sitting on the counter between you, and that's okay.`,
            `She starts writing again, slowly. Sometimes she plays for the shop after closing, and you listen from behind the counter, and it's enough. It's almost enough. It's a kind of enough.`
          ]
        }
      }
    },

    dev: {
      name: 'Dev Anand',
      first: 'Dev',
      age: 31,
      role: 'Pastry chef · service ends at one',
      blurb: 'Cardamom, flour on his sleeve, an apology ready.',
      palette: { a: '#79d6c8', b: '#1c4f4a', light: '#d9fff9' },
      nights: [
        [
          beat('narrator',
            `At 1:12 the door bangs open and Dev Anand shoulders in with a pastry box, a coat full of flour, and an apology already in progress.`,
            pick(`Take the box and set two plates on the counter.`, { w: 2 }, 'dev',
              `He blinks. "You're supposed to say no. People always say no." He sits down before you can change your mind.`),
            pick(`Lock the door behind him and flip the sign.`, { s: 2 }, 'dev',
              `He laughs, startled. "Rebellious." He sets the box down like it's contraband. "I like it."`),
            pick(`"Sit. You look like you've been standing since Tuesday."`, { d: 2 }, 'dev',
              `He sits. All at once, like a coat falling off a hook. "Since Monday, actually," he says.`)
          ),
          beat('dev',
            `"What do you do," he asks, mouth full of his own croissant, "when you can't sleep?"`,
            pick(`"Read other people's margin notes."`, { d: 2 }, 'dev',
              `"Any good ones?" "One said: 'I keep this book to remember I once felt this much.'" He goes quiet. "People are enormous," he says.`),
            pick(`"Invent drinks nobody orders."`, { s: 2 }, 'dev',
              `"Tell me one." "A 'Two A.M.' It's just hot milk and too much honey." "...I would order that," he says, wounded.`),
            pick(`"Talk to the regulars. Present company included."`, { w: 2 }, 'dev',
              `He smiles into his coffee. "Present company is very glad to hear it."`)
          )
        ],
        [
          beat('narrator',
            `He arrives at one with a cake box tied in string and sets it on the counter without a word. Inside is a small, perfect cardamom cake. "It was for a wedding," he says. "It got cancelled. I didn't know what else to do with it."`,
            pick(`Cut two slices and hand him a fork.`, { w: 2 }, 'dev',
              `He stares at the slice like it might bite. Then he eats, and his eyes go glassy, and he says, "Oh. It's good. It's actually good."`),
            pick(`"What would you make if no one was grading you?"`, { d: 2 }, 'dev',
              `He thinks about it for a long time. "A six-seat place," he says. "No menu. Whatever's good that morning."`),
            pick(`"Teach me to make the thing you're best at."`, { s: 2 }, 'dev',
              `"At two in the morning?" He rolls up his sleeves. "Fine. But you're going to get flour in places flour shouldn't be."`)
          ),
          beat('dev',
            `"The restaurant's not doing well," he says, too casually. "I cover for my dad's loans. Everyone thinks I'm fine because I'm the one who notices when they're not."`,
            pick(`"I noticed you."`, { w: 2 }, 'dev',
              `He opens his mouth. Closes it. "That's not fair," he says, voice rough. "You can't just say that."`),
            pick(`"So quit. Let it fail without you."`, { s: 2 }, 'dev',
              `"And then what?" "Then you find out what you want when nobody's watching." He laughs, joyless and a little wild.`),
            pick(`"Who takes care of you?"`, { d: 2 }, 'dev',
              `He's quiet for so long the espresso machine finishes its cycle twice. "Nobody's asked me that," he says. "In years."`)
          )
        ],
        [
          beat('narrator',
            `Two a.m. He comes in with no box, no flour, no apology. Just his coat and his hands in his pockets. "I didn't come to deliver anything tonight," he says.`,
            pick(`"Good. Sit. I made you something."`, { w: 2 }, 'dev',
              `You slide him a cup of hot milk with too much honey. He looks at it, then at you, and has to look away for a second.`),
            pick(`"Then why did you come?"`, { s: 2 }, 'dev',
              `"Because I wanted to," he says, and the words sound newly minted, like he's never spent them before.`),
            pick(`"I know. I've been waiting."`, { d: 2 }, 'dev',
              `"You have?" He sits down slowly. "I'm not used to being expected."`)
          ),
          beat('narrator',
            `He tells you the little shop on Alder Street is available. Six seats, a window, a stove older than both of you. "I could take it," he says. "Or I could stay where it's safe."`,
            pick(`"Take it. I'll come by every morning."`, { w: 2 }, 'dev',
              `"Every morning is a lot of mornings," he says. "I'm counting on it," you say.`),
            pick(`"Take it, and let me paint the sign."`, { s: 2 }, 'dev',
              `"You can't paint." "I'll learn." He laughs — really laughs — and it changes the whole room.`),
            pick(`"What does safe ever make?"`, { d: 2 }, 'dev',
              `He turns his cup slowly. "Nothing worth eating," he says at last.`)
          ),
          beat('dev',
            `"I keep waiting for someone to tell me it's okay to want this." He looks at you. "So. Tell me."`,
            pick(`"It's okay to want this. All of it."`, { w: 2 }, 'dev',
              `He nods, once, and something in him finally sits down.`),
            pick(`"Want it loudly. I dare you."`, { s: 2 }, 'dev',
              `"Loudly," he repeats, delighted. "I've never done anything loudly."`),
            pick(`"You don't need permission. But I'm glad you asked me."`, { d: 2 }, 'dev',
              `"You're glad," he says, testing it. "Yeah. I'm glad too."`)
          )
        ]
      ],
      finale: [
        beat('narrator',
          `Odile's Festival of Small Things. One lamp, one table. Dev arrives with a cake and a folded lease, and sets both down in front of you.`,
          pick(`"You signed it."`, { w: 2 }, 'dev',
            `"I signed it." He can't stop smiling. "Six seats. A window. A stove older than both of us."`),
          pick(`"What's the cake for?"`, { s: 2 }, 'dev',
            `"Celebrating. Also apologizing. I'm told I'm bad at both." He cuts you the first slice.`),
          pick(`"You look different."`, { d: 2 }, 'dev',
            `"I slept," he says. "Eight hours. I'd forgotten what it was like to wake up in my own life."`)
        ),
        beat('dev',
          `"There's a chair by the window," he says. "At the new place. It's yours, if you want it. Every morning."`,
          pick(`"Every morning."`, { w: 2 }, 'dev',
            `He exhales, like he's been holding that answer since the day you took the box from him.`),
          pick(`"Only if you make the terrible coffee."`, { s: 2 }, 'dev',
            `"I'll make it worse than the Lantern's," he promises, delighted.`),
          pick(`"I want it. But I want you to want it too — not just to be generous."`, { d: 2 }, 'dev',
            `He sets down the knife. "I want it," he says, without the usual armor. "I want it so much it scares me."`)
        )
      ],
      endings: {
        warm: {
          title: 'Six Seats',
          prose: [
            `He takes the shop on Alder Street. Six seats, a window full of morning, a stove older than both of you. You paint the sign badly. He keeps it anyway.`,
            `On opening day there's a line down the block, and he looks at it like a man who has just learned the world is kind. He finds you in the crowd and mouths, "Every morning." You nod. Every morning.`
          ]
        },
        spark: {
          title: 'Proof',
          prose: [
            `Six seats, a good stove, and a sign you painted with a shaky hand. It should be terrifying. It turns out Dev is terrifyingly good at being happy.`,
            `He invents a pastry called the Two A.M. — hot milk, honey, cardamom — and puts it on the menu with your name in tiny letters. When you ask why, he says, "Because you're the proof it's a real thing."`
          ]
        },
        depth: {
          title: 'Someone Notices',
          prose: [
            `He doesn't open the shop. Not yet. First he sleeps for a week, then he sits in the Lantern every night and learns how to be a person who is looked after. It's harder than pastry.`,
            `By autumn he's ready. Six seats, a window, a stove. And one chair that's always empty at closing — because you're not a customer, and he likes to sit with you in the quiet and not have to earn it.`
          ]
        },
        almost: {
          title: 'The Box on the Counter',
          prose: [
            `He takes the shop. You don't. There's no dramatic reason — just timing, and the way two tired people can love each other and still miss the turn.`,
            `He leaves a box on the counter every night he's open. Some nights it's cake. Some nights it's a note. You keep every one, and you never quite say why, and he never quite asks.`
          ]
        },
        friend: {
          title: 'Extra Croissant',
          prose: [
            `He's still here at one, still with the box, still pretending the extras are an accident. You've stopped pretending to believe him.`,
            `His little shop happens, eventually. You're the first customer. He won't take your money, and you let him not take it, and the two of you sit in the window in the morning light and talk about nothing. It's good. It's a good life.`
          ]
        }
      }
    },

    jun: {
      name: 'Jun Park',
      first: 'Jun',
      age: 27,
      role: 'Tattoo artist · insomniac poet',
      blurb: 'A napkin, a pen, four a.m. energy at all hours.',
      palette: { a: '#b79cf0', b: '#3f2a6b', light: '#efe6ff' },
      nights: [
        [
          beat('narrator',
            `At 2:20 you find Jun Park asleep in the poetry section, a napkin over their face, boots still on. The napkin has writing on it.`,
            pick(`Read the napkin. Gently.`, { d: 2 }, 'narrator',
              `"i keep leaving pieces of myself in public places," it says, "hoping one of them will be found and kept." You fold it carefully and put it in your pocket.`),
            pick(`Drape your cardigan over them.`, { w: 2 }, 'narrator',
              `They surface ten minutes later wearing it like a cape. "I have been knighted," they announce. "By a cardigan."`),
            pick(`Turn on the radio, loud.`, { s: 2 }, 'narrator',
              `They sit bolt upright. "I wasn't sleeping. I was resting my eyes on the inside."`)
          ),
          beat('jun',
            `"Okay, real question." They're eating stale biscotti like it's a religious experience. "Why does a bookshop need a night shift? Books don't get up to anything."`,
            pick(`"People do. Books are the alibi."`, { s: 2 }, 'jun',
              `They point at you with the biscotti. "That's going in a poem. I'm stealing it. You've been warned."`),
            pick(`"Some nights the shop gets lonely."`, { w: 2 }, 'jun',
              `They soften. "Yeah," they say. "I know that one."`),
            pick(`"Because someone has to be awake when the city isn't."`, { d: 2 }, 'jun',
              `"The night shift as an act of love," they say. "Okay. I'm staying."`)
          )
        ],
        [
          beat('jun',
            `"I tattooed a line of a poem on a guy's ribs today," Jun says. "He cried. Not, like, pain-cried. He read it in the mirror and cried." They pick at their sleeve. "I don't know if I helped or just... opened something."`,
            pick(`"Sometimes opening is the help."`, { d: 2 }, 'jun',
              `"Ugh," they say, and put their head on the counter. "Say things like that and I'll have to be your friend forever."`),
            pick(`"Did you stay with him while he cried?"`, { w: 2 }, 'jun',
              `"Yeah. I held the mirror." They shrug, but their voice is smaller. "Nobody should cry alone in a strip-lit room."`),
            pick(`"What line was it?"`, { s: 2 }, 'jun',
              `"'The wound is the place where the light enters you.'" They grin. "Rumi. I know. I'm insufferable."`)
          ),
          beat('narrator',
            `Later, they admit the napkins started after their brother died. "The words had to go somewhere," they say. "So I put them in books for strangers. It's stupid."`,
            pick(`"It's not stupid. It's a letter with no address."`, { d: 2 }, 'jun',
              `They go still. "A letter with no address," they repeat, and their eyes shine. "Okay. That's the one. That's the poem."`),
            pick(`"Then leave one for me."`, { w: 2 }, 'jun',
              `"Careful what you ask for." But they're already reaching for a napkin.`),
            pick(`"Do you ever write one for yourself?"`, { s: 2 }, 'jun',
              `"...No." A beat. "That's a very rude question. I love it."`)
          )
        ],
        [
          beat('narrator',
            `Jun is waiting outside at closing, in the cold, with a paper cup of terrible coffee and no explanation. "I have a proposal," they say. "It's stupid. Hear me out."`,
            pick(`"I'm listening."`, { w: 2 }, 'jun',
              `"See, that's why it's you," they mutter, mostly to themself.`),
            pick(`"Is the proposal illegal?"`, { s: 2 }, 'jun',
              `"Only aesthetically." They grin. "Come see my studio. Four a.m. is the best time. The light does this thing."`),
            pick(`"You're nervous. You're never nervous."`, { d: 2 }, 'jun',
              `"I'm extremely nervous," they admit. "I'm usually funny instead. Give me a second."`)
          ),
          beat('narrator',
            `The studio is upstairs from a laundromat: warm, inked, a wall of half-finished sketches. On the desk is a stack of napkins. Every one is in your handwriting — no. Every one is addressed to you.`,
            pick(`"How long?"`, { d: 2 }, 'jun',
              `"Since the first night you let me sleep in the poetry section," they say. "I'm not subtle. I know."`),
            pick(`"You've been writing to me for weeks and never said anything?"`, { w: 2 }, 'jun',
              `"I'm better on paper," they say. "Less... all of this." They gesture at themself.`),
            pick(`Read one out loud.`, { s: 2 }, 'narrator',
              `"I keep leaving pieces of myself in public places," you read. Jun covers their face with both hands. "Oh no. Oh no, you found the first one."`)
          ),
          beat('jun',
            `"I got offered a residency. Three months, another city." They look at the napkins, then at you. "I don't want to be a person who leaves. But I don't want to be a person who's too scared to go, either."`,
            pick(`"Go. I'll keep the light on."`, { w: 2 }, 'jun',
              `"The Lantern never closes," they say, half a question. "Not for you," you say.`),
            pick(`"Go, and send me a napkin from every city."`, { s: 2 }, 'jun',
              `They laugh, bright and wet. "Deal. I'll need your address." "You know where I live." "I do," they say, "but I wanted to hear you say it."`),
            pick(`"You're not leaving. You're going. There's a difference."`, { d: 2 }, 'jun',
              `They stare at you. "That's the whole poem," they say. "That's the whole thing."`)
          )
        ]
      ],
      finale: [
        beat('narrator',
          `Odile's Festival of Small Things. One lamp, one table. Jun is already there, with a new napkin and a pen they keep clicking.`,
          pick(`"Is that for me?"`, { s: 2 }, 'jun',
            `"No," they say, and turn it over. It's for you.`),
          pick(`"You're early."`, { w: 2 }, 'jun',
            `"I've been early for three weeks," they say. "I'm trying to be a person who shows up."`),
          pick(`"You don't need the napkin."`, { d: 2 }, 'jun',
            `"I know," they say. "But I want to say it in my own handwriting first."`)
        ),
        beat('jun',
          `"Three months," they say. "Tell me something to take with me."`,
          pick(`"Take the cardigan. It's cold there."`, { w: 2 }, 'jun',
            `"It's your cardigan," they say, already wrapping it around their shoulders. "I'm keeping it forever now. That's the rule."`),
          pick(`"Take me with you in September."`, { s: 2 }, 'jun',
            `They look up fast. "You'd come?" "For a week," you say. "Then we'll see." They grin like the sun coming up.`),
          pick(`"Take the napkin. I'll keep the words."`, { d: 2 }, 'jun',
            `They fold it carefully and press it into your palm. "Then it's not unfinished anymore," they say.`)
        )
      ],
      endings: {
        warm: {
          title: 'Ink and Napkins',
          prose: [
            `They go. Three months. The napkins arrive in envelopes with foreign stamps and terrible handwriting, and you keep every one in a shoebox under the counter.`,
            `They come back in the summer with a new tattoo and an old cardigan, and they sit on the counter and read you the poem they finally finished. It's about a bookshop. It's about you. It's not stupid.`
          ]
        },
        spark: {
          title: 'Four A.M. Studio',
          prose: [
            `They go, and you go with them in September, for a week that turns into two. The studio there is smaller and louder. They tattoo your forearm at four in the morning and you don't flinch.`,
            `The residency becomes a year, then a city. You keep the Lantern's spare key on your ring like a talisman. When they ask if you miss it, you say yes. When they ask if you want to go back, you look at them and say, "Not yet."`
          ]
        },
        depth: {
          title: 'The Words Go Somewhere',
          prose: [
            `They go. You don't ask them to stay. The night before, they leave one last napkin on the poetry shelf, and you don't read it until they're gone.`,
            `"I keep leaving pieces of myself in public places," it says, "and one of them got kept." You put it in the shoebox with the others, and you keep the light on, because that's the whole point of a lantern.`
          ]
        },
        almost: {
          title: 'A Napkin, Unfinished',
          prose: [
            `They go, and the napkins come for a while, and then they don't. Not out of cruelty — just distance, and a life that gets loud.`,
            `You still find their handwriting in the margins of the poetry books sometimes. You don't throw them out. Some letters don't need an address to arrive.`
          ]
        },
        friend: {
          title: 'The Good Chair',
          prose: [
            `They don't go. The residency falls through, or they turn it down — they're vague about it, in the way they're vague about anything that hurt.`,
            `They take the good chair by the window and write there most nights, and you bring them terrible coffee, and they read you things before they're finished. You're the first person who ever hears them. That matters.`
          ]
        }
      }
    }
  };

  const ORDER = ['mara', 'dev', 'jun'];

  const VARIANT_LABEL = { warm: 'warmth', spark: 'spark', depth: 'depth', almost: 'almost', friend: 'friendship' };
  const ENDING_SUB = {
    warm: 'THE SLOW KIND OF YES',
    spark: 'BRIGHT · AND NOT AFRAID OF IT',
    depth: 'THE SLOW KIND OF KNOWING',
    almost: 'NOT QUITE · BUT NOT NOTHING',
    friend: 'FRIENDSHIP · NOT A CONSOLATION PRIZE',
    solo: 'ALONE · AND NOT LONELY'
  };
  const VARIANT_ORDER = ['warm', 'spark', 'depth', 'almost', 'friend'];

  const SOLO_ENDING = {
    title: 'The Keeper',
    prose: [
      `You close up alone. The sign, the lamps, the chairs. Odile's note is still taped inside the register: "Feed the regulars. They're the ones who keep the lights on."`,
      `You've learned the shop's rhythms — which floorboard complains, which book falls open to the same page, which hour the city finally goes quiet. You keep the light on. Not for anyone in particular. For the ones who might come in.`,
      `Some nights, someone does.`
    ]
  };

  const SOLO_NIGHTS = [
    `You close up alone. You sweep, you stack the returns, you water the sad fern by the window. The city ticks over. Nobody comes in. It is, you decide, a good kind of quiet.`,
    `You close up alone again. You read four pages of a book you've been carrying around for a month, then just listen to the rain. Somewhere upstairs, a pipe complains. You agree with it.`,
    `Last night before the repairs. You close up alone, slowly, and turn the lamps down one by one. The shop feels enormous. It feels like it's waiting for something.`
  ];

  const PROLOGUE = [
    beat('narrator',
      `The Lantern sits on the corner of Ferris and Ninth, wedged between a shuttered tailor and a shop that sells nothing but clocks. It has never officially closed. Some nights the door locks at eleven. Some nights it doesn't.`),
    beat('narrator',
      `Odile left you the keys, the kettle, and a note taped inside the register, your name on the envelope: "{name} — feed the regulars. They're the ones who keep the lights on." You've worked the night shift for three weeks. You're beginning to understand the note.`)
  ];

  const JOURNAL = {
    mara: [
      `Mara leaves at closing with her book right side up. At the door she pauses, as if she's forgotten something, then decides not to say it. The bell rings once.`,
      `The piano keeps the shape of her hands for a while after she goes. You find a set list in the returns pile, and a note on the back: "Two chords. Your fault."`,
      `Mara walks you home the long way. At the corner she says goodnight like it's a question, and you answer it by staying a moment longer.`
    ],
    dev: [
      `Dev leaves with an empty box and a lighter step. Halfway down the street he turns around and waves with his whole arm, and you pretend not to find it charming.`,
      `The cardamom cake is gone by closing. Dev washes the plates himself, humming, and you let him, because he looks happier standing than he did sitting.`,
      `Dev is the last to go. He squeezes your shoulder on the way out, careful, like you're something he doesn't want to drop. The street outside is very quiet.`
    ],
    jun: [
      `Jun wakes up, apologizes for nothing in particular, and steals a biscotti on the way out. The napkin is still in your pocket. You've read it three times.`,
      `Jun reads you four napkins before they leave, then takes the fifth one back, blushing. "That one's not ready," they say, and it's the only time all night they've been shy.`,
      `Jun leaves last, walking backward into the rain so they can keep talking to you. You hear them laughing three doors down.`
    ],
    solo: [
      `You close up alone. The kettle ticks as it cools. Somewhere above the shop, a floorboard settles, and you decide it's friendly.`,
      `You close up alone again. You read by the window until the rain stops, then a little longer. The city sounds like it's breathing.`,
      `You close up alone on the last night. You turn the lamps down one by one, and the shop says nothing, and that's all right.`
    ]
  };

  const HUB_COPY = [
    {
      title: 'Who stays after closing?',
      lede: `The rain has stopped. The kettle hasn't. Three people are pretending not to wait for you to finish closing.`
    },
    {
      title: 'Who do you want to know better?',
      lede: `The city is doing its quietest impression of itself. Someone has left a lamp on in the window, and someone else is trying not to notice.`
    },
    {
      title: 'One last night. Who do you keep?',
      lede: `The shop closes for repairs tomorrow. Odile says the Festival of Small Things goes ahead anyway — one lamp, one table, whoever shows up.`
    }
  ];

  /* ---------------- portrait generator ---------------- */
  let uid = 0;

  function portraitSVG(id) {
    const c = CAST[id];
    const pal = c ? c.palette : { a: '#ec93ab', b: '#5a2739', light: '#ffe4ec' };
    const u = 'p' + (++uid);
    const hair = {
      mara: `<path d="M61 142 C56 104 63 76 78 64 C88 55 112 55 122 64 C137 76 144 104 139 142 L127 142 C130 116 122 102 100 102 C78 102 70 116 73 142 Z" fill="#151021"/>
             <path d="M72 101 C77 80 90 69 104 71 C119 73 131 84 136 101 C126 91 113 87 100 89 C86 91 78 95 72 101 Z" fill="#151021"/>`,
      dev: `<path d="M63 108 C59 82 71 61 90 56 C101 49 118 52 126 61 C142 67 149 84 144 108 C139 93 128 86 118 87 C110 79 93 79 85 87 C73 86 67 94 63 108 Z" fill="#151021"/>
            <path d="M74 66 C72 58 78 52 86 54 C90 48 100 48 104 54 C112 52 118 60 115 66 C108 62 100 62 94 64 C87 62 79 63 74 66 Z" fill="#151021"/>`,
      jun: `<circle cx="100" cy="50" r="15" fill="#151021"/>
            <path d="M65 110 C62 83 76 62 100 58 C124 62 138 83 135 110 C131 93 119 86 100 86 C81 86 69 93 65 110 Z" fill="#151021"/>
            <path d="M67 92 C61 105 61 122 65 136" stroke="#151021" stroke-width="7" fill="none" stroke-linecap="round"/>
            <path d="M133 94 C138 108 137 124 133 138" stroke="#151021" stroke-width="6" fill="none" stroke-linecap="round"/>`
    }[id] || `<path d="M64 110 C62 82 78 60 100 60 C122 60 138 82 136 110 C131 94 118 86 100 86 C82 86 69 94 64 110 Z" fill="#151021"/>`;

    const bigMotif = '';

    const motif = {
      mara: `<g transform="translate(151,30)" stroke="${pal.light}" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"><path d="M0 0v16M5 0v16M10 0v16M0 16h10"/></g>`,
      dev: `<g transform="translate(152,34)" stroke="${pal.light}" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"><path d="M-6 7h12v8h-12z"/><path d="M-6 7c3-4 9-4 12 0"/><path d="M0 3V0"/><circle cx="0" cy="-2" r="1.4" fill="${pal.light}"/></g>`,
      jun: `<g transform="translate(153,32)" stroke="${pal.light}" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"><path d="M-8 0h16M-8 6h11M-8 12h16"/></g>`
    }[id] || '';

    return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Portrait of ${c ? c.name : 'you'}">
      <defs>
        <radialGradient id="${u}bg" cx="50%" cy="28%" r="86%">
          <stop offset="0%" stop-color="${pal.a}" stop-opacity=".92"/>
          <stop offset="42%" stop-color="${pal.b}" stop-opacity=".78"/>
          <stop offset="100%" stop-color="#08070d"/>
        </radialGradient>
        <linearGradient id="${u}rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${pal.light}" stop-opacity=".9"/>
          <stop offset="1" stop-color="${pal.a}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="200" height="240" fill="url(#${u}bg)"/>
      <circle cx="100" cy="102" r="88" fill="none" stroke="${pal.light}" stroke-opacity=".07"/>
      <circle cx="100" cy="102" r="74" fill="none" stroke="${pal.light}" stroke-opacity=".06"/>
      <circle cx="100" cy="102" r="48" fill="${pal.light}" opacity=".05"/>
      ${bigMotif}
      <g>
        <path d="M16 240 C24 192 58 168 100 168 C142 168 176 192 184 240 Z" fill="#0a0810"/>
        <rect x="88" y="140" width="24" height="32" rx="10" fill="#0a0810"/>
        <circle cx="100" cy="110" r="37" fill="#0c0a14"/>
        ${hair}
      </g>
      <path d="M74 78 C82 65 96 58 110 60" stroke="${pal.light}" stroke-opacity=".2" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g stroke="${pal.light}" stroke-opacity=".32" stroke-width="1.6" fill="none" stroke-linecap="round">
        <path d="M86 111q5 3 10 0"/>
        <path d="M104 111q5 3 10 0"/>
        <path d="M97 130h6"/>
      </g>
      <path d="M77 95 C82 83 93 78 104 80" stroke="url(#${u}rim)" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/>
      <path d="M35 238 C44 200 70 181 100 181" stroke="url(#${u}rim)" stroke-width="1.6" fill="none" opacity=".4" stroke-linecap="round"/>
      ${motif}
    </svg>`;
  }

  /* ---------------- endings registry ---------------- */
  function allEndings() {
    const list = [];
    ORDER.forEach((charId) => {
      VARIANT_ORDER.forEach((variant) => {
        const e = CAST[charId].endings[variant];
        list.push({ id: charId + ':' + variant, char: charId, variant, title: e.title, prose: e.prose });
      });
    });
    list.push({ id: 'solo', char: null, variant: 'solo', title: SOLO_ENDING.title, prose: SOLO_ENDING.prose });
    return list;
  }

  const ENDINGS = allEndings();
  const ENDING_BY_ID = Object.fromEntries(ENDINGS.map((e) => [e.id, e]));
  const TOTAL_ENDINGS = ENDINGS.length;

  let unlocked = new Set(store.get(ENDINGS_KEY, []));

  /* ---------------- run state ---------------- */
  let state = null;

  function freshRoute() {
    return { mara: { w: 0, s: 0, d: 0 }, dev: { w: 0, s: 0, d: 0 }, jun: { w: 0, s: 0, d: 0 } };
  }

  function newState(name) {
    return { name, night: 1, route: freshRoute(), alone: 0, atFinale: false, started: true };
  }

  function saveRun() {
    if (!state) return;
    store.set(SAVE_KEY, {
      name: state.name,
      night: state.night,
      route: state.route,
      alone: state.alone,
      atFinale: state.atFinale,
      savedAt: Date.now()
    });
  }

  function loadRun() {
    const s = store.get(SAVE_KEY, null);
    if (!s || !s.name || !s.route) return null;
    return {
      name: s.name,
      night: s.night || 1,
      route: s.route,
      alone: s.alone || 0,
      atFinale: !!s.atFinale,
      started: true
    };
  }

  function interp(text) {
    return String(text).replace(/\{name\}/g, (state && state.name) || 'Rae');
  }

  function scoreOf(charId) {
    const r = state.route[charId];
    return r.w + r.s + r.d;
  }

  function dominantTrait(r) {
    if (r.d >= r.w && r.d >= r.s) return 'depth';
    if (r.w >= r.s) return 'warm';
    return 'spark';
  }

  function bondLabel(charId) {
    const s = scoreOf(charId);
    if (s <= 2) return 'a stranger';
    if (s <= 5) return 'a regular';
    if (s <= 9) return 'a friend';
    if (s <= 12) return 'close';
    return 'something real';
  }

  /* ---------------- screens ---------------- */
  function show(name) {
    $$('.screen').forEach((s) => s.classList.toggle('active', s.id === 'screen-' + name));
    const inRun = state && !state.finished;
    const showBadge = inRun && ['hub', 'scene', 'journal', 'finale'].includes(name);
    $('#nightBadge').hidden = !showBadge;
    if (showBadge) $('#nightBadge').textContent = 'Night ' + clamp(state.night, 1, 3) + ' / 3';
    updateFoot();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function updateFoot() {
    $('#footCount').textContent = unlocked.size + ' of ' + TOTAL_ENDINGS + ' endings found';
  }

  /* ---------------- sound ---------------- */
  const Sound = {
    on: false,
    ctx: null,
    master: null,
    pad: [],
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 720;
      filter.Q.value = 0.6;
      filter.connect(this.master);
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.045;
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain).connect(filter.frequency);
      lfo.start();
      [110, 164.81, 220, 329.63].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = i % 2 ? 'triangle' : 'sine';
        osc.frequency.value = f;
        osc.detune.value = i % 2 ? 4 : -3;
        g.gain.value = 0.035 / (i + 1);
        osc.connect(g).connect(filter);
        osc.start();
        this.pad.push(osc);
      });
    },
    setOn(next) {
      this.on = next;
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.linearRampToValueAtTime(next ? 0.6 : 0, t + 0.8);
      store.set(SOUND_KEY, next ? 'on' : 'off');
      updateSoundBtn();
    },
    toggle() { this.setOn(!this.on); },
    click() {
      if (!this.on || !this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + 0.18);
    }
  };

  function updateSoundBtn() {
    const btn = $('#soundBtn');
    btn.textContent = 'Sound · ' + (Sound.on ? 'on' : 'off');
    btn.setAttribute('aria-pressed', Sound.on ? 'true' : 'false');
  }

  /* ---------------- ambient canvas ---------------- */
  function initAmbient() {
    const canvas = $('#ambient');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    const colors = ['233,184,120', '183,156,240', '121,214,200', '236,147,171'];
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const sc = sprite.getContext('2d');
    const grad = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.4)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    sc.fillStyle = grad;
    sc.fillRect(0, 0, 64, 64);

    let dots = [];
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(38, Math.round((w * h) / 34000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 8 + Math.random() * 42,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.05 - Math.random() * 0.14,
        a: 0.03 + Math.random() * 0.08,
        c: colors[(Math.random() * colors.length) | 0]
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -d.r) { d.y = h + d.r; d.x = Math.random() * w; }
        if (d.x < -d.r) d.x = w + d.r;
        if (d.x > w + d.r) d.x = -d.r;
        ctx.globalAlpha = d.a;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.scale(d.r / 32, d.r / 32);
        ctx.drawImage(tinted(d.c), -32, -32, 64, 64);
        ctx.restore();
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      if (!reduce) requestAnimationFrame(frame);
    }

    const cache = {};
    function tinted(rgb) {
      if (cache[rgb]) return cache[rgb];
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const g = c.getContext('2d');
      g.drawImage(sprite, 0, 0);
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = 'rgb(' + rgb + ')';
      g.fillRect(0, 0, 64, 64);
      cache[rgb] = c;
      return c;
    }

    resize();
    window.addEventListener('resize', resize);
    frame();
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg) {
    let el = $('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------------- typewriter ---------------- */
  const lineEl = () => $('#line');
  const typer = { timer: null, full: '', idx: 0, node: null, caret: null, done: true, cb: null };

  function typeText(text, cb) {
    stopTyping();
    const el = lineEl();
    el.innerHTML = '';
    const node = document.createTextNode('');
    const caret = document.createElement('span');
    caret.className = 'caret';
    el.append(node, caret);
    typer.full = text;
    typer.idx = 0;
    typer.node = node;
    typer.caret = caret;
    typer.done = false;
    typer.cb = cb;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishTyping();
      return;
    }
    step();
  }

  function step() {
    if (typer.idx >= typer.full.length) { finishTyping(); return; }
    const ch = typer.full[typer.idx++];
    typer.node.data = typer.full.slice(0, typer.idx);
    let delay = 17;
    if (ch === '.' || ch === '!' || ch === '?') delay = 150;
    else if (ch === ',' || ch === ';' || ch === '—') delay = 70;
    typer.timer = setTimeout(step, delay);
  }

  function finishTyping() {
    clearTimeout(typer.timer);
    if (typer.node) typer.node.data = typer.full;
    if (typer.caret && typer.caret.parentNode) typer.caret.remove();
    typer.done = true;
    const cb = typer.cb;
    typer.cb = null;
    if (cb) cb();
  }

  function stopTyping() {
    clearTimeout(typer.timer);
    typer.done = true;
    typer.cb = null;
  }

  function skipTyping() {
    if (!typer.done) finishTyping();
    else if (!$('#continueBtn').hidden) $('#continueBtn').click();
  }

  /* ---------------- scene engine ---------------- */
  let scene = null;

  function whoName(who) {
    if (!who || who === 'narrator') return 'The Lantern';
    if (who === 'you') return (state && state.name) || 'You';
    return CAST[who] ? CAST[who].first : 'The Lantern';
  }

  function setSpeaker(who, charId) {
    const el = $('#speaker');
    el.textContent = whoName(who);
    const accentId = who && who !== 'narrator' && who !== 'you' ? who : charId;
    const pal = accentId && CAST[accentId] ? CAST[accentId].palette.a : '#efe6d8';
    $('#sceneBody').style.setProperty('--accent', pal);
  }

  function openScene(charId, beats, mode) {
    scene = { charId, beats, i: 0, mode, busy: false };
    const pal = charId && CAST[charId] ? CAST[charId].palette.a : '#e9b878';
    $('#sceneBody').style.setProperty('--accent', pal);
    $('#sceneEyebrow').textContent = mode === 'finale'
      ? 'The last night · under the lamp'
      : mode === 'prologue'
        ? '11:58 PM · The Lantern'
        : 'Night ' + clamp(state.night, 1, 3) + ' · The Lantern';

    const portrait = $('#scenePortrait');
    portrait.innerHTML = portraitSVG(charId || 'you');
    $('#sceneMeta').innerHTML = charId
      ? escapeHtml(CAST[charId].name) + ' · ' + CAST[charId].age + '<br>' + escapeHtml(CAST[charId].role)
      : 'You<br>keeper of the night shift';
    $('#sceneBody').style.setProperty('--accent-soft', hexA(pal, 0.1));

    show('scene');
    renderBeat();
  }

  function renderBeat() {
    const b = scene.beats[scene.i];
    scene.busy = false;
    setSpeaker(b.who, scene.charId);
    $('#choices').innerHTML = '';
    $('#continueBtn').hidden = true;
    typeText(interp(b.text), () => {
      if (b.choices && b.choices.length) renderChoices(b.choices);
      else $('#continueBtn').hidden = false;
    });
  }

  function renderChoices(items) {
    const box = $('#choices');
    box.innerHTML = '';
    items.forEach((c, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice';
      btn.style.setProperty('--delay', (i * 0.06) + 's');
      btn.innerHTML = '<span class="num">' + (i + 1) + '</span><span></span>';
      btn.lastElementChild.textContent = interp(c.label);
      btn.addEventListener('click', () => choose(c));
      box.appendChild(btn);
    });
  }

  function choose(c) {
    if (!scene || scene.busy) return;
    scene.busy = true;
    Sound.click();
    if (scene.charId && c.pts) {
      const r = state.route[scene.charId];
      r.w += c.pts.w || 0;
      r.s += c.pts.s || 0;
      r.d += c.pts.d || 0;
    }
    $('#choices').innerHTML = '';
    $('#continueBtn').hidden = true;
    setSpeaker(c.reply.who, scene.charId);
    typeText(interp(c.reply.text), () => {
      scene.busy = false;
      $('#continueBtn').hidden = false;
    });
  }

  function advance() {
    if (!scene || scene.busy) return;
    scene.i += 1;
    if (scene.i >= scene.beats.length) finishScene();
    else renderBeat();
  }

  function finishScene() {
    const finished = scene;
    scene = null;
    if (finished.mode === 'finale') showEnding(finished.charId);
    else if (finished.mode === 'prologue') showHub();
    else if (finished.mode === 'solo') endNightJournal(null);
    else endNightJournal(finished.charId);
  }

  /* ---------------- hub / night flow ---------------- */
  function showHub() {
    if (state.night > 3) { showFinale(); return; }
    const copy = HUB_COPY[state.night - 1];
    $('#hubEyebrow').textContent = 'Night ' + state.night + ' · 12:07 AM · ' + state.name;
    $('#hubTitle').textContent = copy.title;
    $('#hubLede').textContent = copy.lede;
    renderCompanions($('#companionGrid'), false);
    show('hub');
  }

  function renderCompanions(grid, finale) {
    grid.innerHTML = '';
    ORDER.forEach((id, i) => {
      const c = CAST[id];
      const r = state.route[id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card';
      card.style.setProperty('--card-accent', c.palette.a);
      card.style.setProperty('--card-glow', hexA(c.palette.a, 0.16));
      card.style.setProperty('--card-tint', hexA(c.palette.a, 0.08));
      card.style.setProperty('--delay', (i * 0.07) + 's');
      card.innerHTML =
        '<div class="card-top">' +
          '<div class="card-portrait">' + portraitSVG(id) + '</div>' +
          '<div><div class="card-name">' + c.name + '</div>' +
          '<div class="card-role">' + c.age + ' · ' + c.role + '</div></div>' +
        '</div>' +
        '<p class="card-blurb">' + c.blurb + '</p>' +
        traitsMarkup(r) +
        '<span class="card-cta">' + (finale ? 'Find them under the lamp' : 'Spend the late hour') + '</span>';
      card.addEventListener('click', () => {
        if (finale) openScene(id, c.finale, 'finale');
        else startNight(id);
      });
      grid.appendChild(card);
    });

    const solo = document.createElement('button');
    solo.type = 'button';
    solo.className = 'card card-alone';
    solo.style.setProperty('--delay', (ORDER.length * 0.07) + 's');
    solo.innerHTML =
      '<div class="card-top">' +
        '<div class="card-portrait">' +
          '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
            '<path d="M16 4v6" stroke="#e9b878" stroke-width="1.4" stroke-linecap="round"/>' +
            '<path d="M10 12h12l-2 6h-8z" fill="#e9b878" fill-opacity=".85"/>' +
            '<circle cx="16" cy="23" r="4" fill="#ffe6bf" fill-opacity=".8"/>' +
          '</svg>' +
        '</div>' +
        '<div><div class="card-name">Close up alone</div>' +
        '<div class="card-role">Keep the light on</div></div>' +
      '</div>' +
      '<p class="card-blurb">' +
        (finale
          ? 'Let the night be yours. Odile would understand.'
          : 'Some nights the shop is the only company you need.') +
      '</p>' +
      '<span class="card-cta">' + (finale ? 'Stay and keep the light on' : 'Take the quiet shift') + '</span>';
    solo.addEventListener('click', () => {
      if (finale) { showEnding(null); return; }
      state.alone += 1;
      openScene(null, [beat('narrator', SOLO_NIGHTS[state.night - 1])], 'solo');
    });
    grid.appendChild(solo);
  }

  function traitsMarkup(r) {
    const pct = (v) => clamp(Math.round((v / 10) * 100), 0, 100);
    return '<div class="mini-traits">' +
      '<div class="t"><span>Warmth</span><div class="track"><i style="width:' + pct(r.w) + '%;--tc:var(--gold)"></i></div></div>' +
      '<div class="t"><span>Spark</span><div class="track"><i style="width:' + pct(r.s) + '%;--tc:var(--rose)"></i></div></div>' +
      '<div class="t"><span>Depth</span><div class="track"><i style="width:' + pct(r.d) + '%;--tc:var(--violet)"></i></div></div>' +
      '</div>';
  }

  function startNight(id) {
    state.lastWith = id;
    openScene(id, CAST[id].nights[state.night - 1], 'night');
  }

  function endNightJournal(charId) {
    $('#journalEyebrow').textContent = 'Night ' + state.night + ' · ' + state.name;
    const title = charId ? ('A night with ' + CAST[charId].first + '.') : 'A night alone.';
    $('#journalTitle').textContent = title;
    const key = charId || 'solo';
    const index = clamp(state.night - 1, 0, 2);
    $('#journalCopy').textContent = JOURNAL[key][index];
    $('#journalBonds').innerHTML = ORDER.map((id) => {
      const c = CAST[id];
      const r = state.route[id];
      return '<div class="bond-row">' +
        '<div class="bond-name">' + c.first + '<span class="bond-note">' + bondLabel(id) + '</span></div>' +
        '<div class="bond-traits">' + traitsMarkup(r) + '</div>' +
        '</div>';
    }).join('');
    $('#journalNext').textContent = state.night >= 3 ? 'Go to the last night' : 'Let the night end';
    show('journal');
  }

  function nextNight() {
    state.night += 1;
    if (state.night > 3) {
      state.atFinale = true;
      saveRun();
      showFinale();
    } else {
      saveRun();
      showHub();
    }
  }

  function showFinale() {
    state.atFinale = true;
    saveRun();
    const grid = $('#finaleGrid');
    renderCompanions(grid, true);
    show('finale');
  }

  /* ---------------- endings ---------------- */
  function showEnding(charId) {
    let variant, ending;
    if (!charId) {
      ending = ENDING_BY_ID['solo'];
      variant = 'solo';
    } else {
      const r = state.route[charId];
      const sc = scoreOf(charId);
      variant = sc >= 12 ? dominantTrait(r) : sc >= 6 ? 'almost' : 'friend';
      ending = ENDING_BY_ID[charId + ':' + variant];
    }

    const isNew = !unlocked.has(ending.id);
    unlocked.add(ending.id);
    store.set(ENDINGS_KEY, Array.from(unlocked));
    store.del(SAVE_KEY);
    state.finished = true;

    const pal = charId ? CAST[charId].palette : { a: '#e9b878', light: '#ffe6bf' };
    const wrap = $('#endingWrap');
    wrap.style.setProperty('--ending-accent', pal.a);
    wrap.style.setProperty('--ending-tint', hexA(pal.a, 0.13));

    $('#endingKicker').textContent = !charId
      ? 'An ending · the light stays on'
      : variant === 'almost'
        ? 'An almost-ending · ' + CAST[charId].name
        : variant === 'friend'
          ? 'An ending in friendship · ' + CAST[charId].name
          : 'An ending in ' + VARIANT_LABEL[variant] + ' · ' + CAST[charId].name;
    $('#endingTitle').textContent = ending.title;
    $('#endingSub').textContent = ENDING_SUB[variant];
    $('#endingProse').innerHTML = ending.prose.map((p) => '<p>' + escapeHtml(interp(p)) + '</p>').join('');

    const stats = [];
    if (charId) {
      const r = state.route[charId];
      stats.push(['Warmth', r.w], ['Spark', r.s], ['Depth', r.d]);
    } else {
      stats.push(['Nights alone', state.alone]);
    }
    stats.push(['Endings', unlocked.size + ' / ' + TOTAL_ENDINGS]);
    $('#endingStats').innerHTML = stats.map(([k, v]) => '<span class="stat-chip">' + k + '<b>' + v + '</b></span>').join('');

    if (isNew) toast('New ending unlocked — ' + ending.title);

    updateFoot();
    show('ending');
  }

  function showGallery(from) {
    galleryReturn = from || 'title';
    $('#galleryLede').textContent = unlocked.size + ' of ' + TOTAL_ENDINGS + ' endings found. The rest are still out there, in the small hours.';
    const groups = $('#galleryGroups');
    groups.innerHTML = '';
    ORDER.forEach((charId) => {
      const c = CAST[charId];
      const g = document.createElement('div');
      g.className = 'gallery-group';
      g.innerHTML = '<h3>' + c.name + ' <span class="ec-tag" style="color:' + c.palette.a + '">' + c.role + '</span></h3>' +
        '<div class="gallery-grid">' + VARIANT_ORDER.map((v) => endingCard(charId + ':' + v)).join('') + '</div>';
      groups.appendChild(g);
    });
    const soloGroup = document.createElement('div');
    soloGroup.className = 'gallery-group';
    soloGroup.innerHTML = '<h3>Alone <span class="ec-tag">the night shift</span></h3>' +
      '<div class="gallery-grid">' + endingCard('solo') + '</div>';
    groups.appendChild(soloGroup);
    show('gallery');
  }

  function endingCard(id) {
    const e = ENDING_BY_ID[id];
    const open = unlocked.has(id);
    const tag = e.char ? CAST[e.char].name.split(' ')[0] + ' · ' + VARIANT_LABEL[e.variant] : 'solo';
    const raw = e.prose[0];
    const excerpt = raw.length > 96 ? raw.slice(0, 96).replace(/\s+\S*$/, '') + '…' : raw;
    const line = open ? escapeHtml(excerpt) : 'Still unwritten.';
    return '<div class="ending-card ' + (open ? '' : 'locked') + '">' +
      '<div class="ec-tag">' + (open ? tag : 'locked') + '</div>' +
      '<div class="ec-title">' + (open ? escapeHtml(e.title) : '???') + '</div>' +
      '<div class="ec-line">' + line + '</div>' +
      '</div>';
  }

  let galleryReturn = 'title';

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function hexA(hex, alpha) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  /* ---------------- title / setup ---------------- */
  function renderCastStrip() {
    const strip = $('#castStrip');
    strip.innerHTML = ORDER.map((id) => {
      const c = CAST[id];
      return '<div class="cast-item">' +
        '<div class="mini-portrait" style="box-shadow:0 0 24px ' + hexA(c.palette.a, 0.28) + '">' + portraitSVG(id) + '</div>' +
        '<b>' + c.name + '</b><small>' + c.age + ' · ' + c.role.split('·')[0].trim() + '</small>' +
        '</div>';
    }).join('');
  }

  function refreshTitle() {
    const s = loadRun();
    $('#resumeBtn').hidden = !s;
    if (s) {
      $('#resumeBtn').textContent = s.atFinale ? 'Continue · the last night' : 'Continue · night ' + Math.min(s.night, 3);
    }
  }

  function beginRun(name) {
    state = newState(name);
    saveRun();
    openScene(null, PROLOGUE, 'prologue');
  }

  function continueRun() {
    if (!state || state.finished) state = loadRun();
    if (!state) { toast('No saved night found.'); refreshTitle(); return; }
    state.started = true;
    if (state.atFinale) showFinale();
    else showHub();
  }

  function goTitle() {
    refreshTitle();
    show('title');
  }

  /* ---------------- wiring ---------------- */
  function wire() {
    renderCastStrip();
    initAmbient();
    refreshTitle();
    updateSoundBtn();
    updateFoot();

    const soundPref = store.get(SOUND_KEY, 'off');
    if (soundPref === 'on') {
      updateSoundBtn();
      const arm = () => {
        Sound.setOn(true);
        window.removeEventListener('pointerdown', arm);
        window.removeEventListener('keydown', arm);
      };
      window.addEventListener('pointerdown', arm, { once: true });
      window.addEventListener('keydown', arm, { once: true });
    }

    $('#startBtn').addEventListener('click', () => {
      Sound.init();
      if (Sound.ctx && Sound.ctx.state === 'suspended') Sound.ctx.resume();
      $('#nameInput').value = '';
      show('name');
      setTimeout(() => $('#nameInput').focus(), 60);
    });

    $('#resumeBtn').addEventListener('click', continueRun);
    $('#homeBtn').addEventListener('click', goTitle);

    $('#nameForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = $('#nameInput').value.trim().replace(/\s+/g, ' ');
      const name = raw ? raw.slice(0, 16) : 'Rae';
      beginRun(name);
    });

    $('#soundBtn').addEventListener('click', () => {
      Sound.init();
      Sound.toggle();
      if (Sound.on) Sound.click();
    });

    $('#galleryBtn').addEventListener('click', () => {
      const active = $('.screen.active');
      showGallery(active && active.id === 'screen-ending' ? 'ending' : 'title');
    });
    $('#endingGalleryBtn').addEventListener('click', () => showGallery('ending'));
    $('#galleryBack').addEventListener('click', () => {
      if (galleryReturn === 'ending' && state) {
        show('ending');
      } else {
        refreshTitle();
        show('title');
      }
    });

    $('#journalNext').addEventListener('click', nextNight);
    $('#continueBtn').addEventListener('click', advance);

    $('#replayBtn').addEventListener('click', () => {
      state = null;
      $('#nameInput').value = '';
      show('name');
      setTimeout(() => $('#nameInput').focus(), 60);
    });

    $('#line').addEventListener('click', skipTyping);

    document.addEventListener('keydown', (e) => {
      if (e.target && e.target.matches && e.target.matches('input, textarea')) return;
      if (/^[1-9]$/.test(e.key)) {
        const btns = $$('#choices .choice');
        const b = btns[parseInt(e.key, 10) - 1];
        if (b) { e.preventDefault(); b.click(); }
      } else if (e.key === 'Enter') {
        const cont = $('#continueBtn');
        if (cont && !cont.hidden) { e.preventDefault(); cont.click(); }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
