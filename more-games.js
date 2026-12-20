// What the newer Games ask. game-content.js turns it into steps.

// Each scene is a short talk. A turn: what they say, what it means, the right reply, then wrong replies with the reason.
export const TALKS = [
  { level: 'A1', place: 'Στο καφέ', turns: [
    ['Good morning! What would you like?', 'Καλημέρα! Τι θα θέλατε;', 'A coffee, please.', ['I am a coffee, please.', 'Έτσι λες ότι εσύ είσαι ο καφές! Αρκεί το «A coffee, please».'], ['I like morning.', 'Αυτό σημαίνει «μου αρέσει πρωί». Σε ρωτούν τι θέλεις να πάρεις.']],
    ['With milk or sugar?', 'Με γάλα ή ζάχαρη;', 'With milk, please.', ['Yes, I am.', 'Το «Yes, I am» σημαίνει «ναι, είμαι». Εδώ πρέπει να διαλέξεις ένα από τα δύο.'], ['At the table.', 'Αυτό λέει πού, «στο τραπέζι». Σε ρωτούν αν θέλεις γάλα ή ζάχαρη.']],
    ['Anything else?', 'Κάτι άλλο;', "No, thank you. That's all.", ['No, I have not else.', 'Δεν το λέμε έτσι. Για «αυτά μόνο» λέμε «That\'s all».'], ['Goodbye for nothing.', 'Για το «αυτά μόνο, ευχαριστώ» λέμε «No, thank you. That\'s all».']],
    ["That's three euros, please.", 'Τρία ευρώ, παρακαλώ.', 'Here you are.', ['Here I am.', 'Αυτό σημαίνει «εδώ είμαι». Όταν δίνουμε κάτι, λέμε «Here you are».'], ["I'm fine, thanks.", 'Αυτό απαντάμε στο «How are you?». Όταν δίνουμε χρήματα, λέμε «Here you are».']],
  ] },
  { level: 'A1', place: 'Στον δρόμο', turns: [
    ['Hello! Can I help you?', 'Γεια σας! Μπορώ να βοηθήσω;', 'Yes, please. Where is the station?', ['Yes, please. Who is the station?', 'Το «who» σημαίνει «ποιος». Για τόπο ρωτάμε «where».'], ['Yes, please. I am the station.', 'Αυτό σημαίνει «εγώ είμαι ο σταθμός»! Ρώτα «Where is the station?».']],
    ['Go straight and turn left.', 'Πηγαίνετε ευθεία και στρίψτε αριστερά.', 'Is it far?', ['Is it fat?', 'Το «fat» σημαίνει «χοντρό»! Το «μακριά» είναι «far».'], ['Is it late?', 'Το «late» είναι για την ώρα. Για την απόσταση λέμε «far».']],
    ['No, it is five minutes on foot.', 'Όχι, είναι πέντε λεπτά με τα πόδια.', 'Great, I can walk.', ['Great, I have five feet.', 'Αυτό σημαίνει ότι έχεις πέντε πόδια! Το «on foot» σημαίνει «με τα πόδια».'], ['Great, I need a plane.', 'Για πέντε λεπτά με τα πόδια δεν χρειάζεται αεροπλάνο!']],
    ['Have a nice day!', 'Καλή σας μέρα!', 'Thank you, you too!', ['Thank you, me too!', 'Το «me too» σημαίνει «κι εγώ». Για το «επίσης» σε ευχή λέμε «you too».'], ['Yes, it is a day.', 'Σου ευχήθηκαν καλή μέρα. Απαντάμε «Thank you, you too!».']],
  ] },
  { level: 'A1', place: 'Στο κατάστημα', turns: [
    ['Hello, can I help you?', 'Γεια σας, μπορώ να βοηθήσω;', 'Yes, I am looking for a coat.', ['Yes, I am looking a coat.', 'Για το «ψάχνω» λέμε «look for». Χωρίς το «for» δεν σημαίνει «ψάχνω».'], ['Yes, I am a coat.', 'Αυτό σημαίνει «είμαι ένα παλτό»! Για το «ψάχνω» λέμε «I am looking for».']],
    ['What size are you?', 'Τι μέγεθος φοράτε;', 'Medium, I think.', ['Monday, I think.', 'Το «Monday» είναι η Δευτέρα. Σε ρωτούν για το μέγεθος.'], ['I am sixty years old.', 'Αυτό είναι η ηλικία. Το «size» σημαίνει «μέγεθος».']],
    ['Would you like to try it on?', 'Θα θέλατε να το δοκιμάσετε;', 'Yes, please. Where can I try it?', ['Yes, I would like to eat it.', 'Αυτό σημαίνει «θα ήθελα να το φάω»! Το «try on» σημαίνει «δοκιμάζω ένα ρούχο».'], ['Yes, I try every day.', 'Αυτό σημαίνει «προσπαθώ κάθε μέρα». Εδώ σε ρωτούν αν θέλεις να το φορέσεις.']],
    ['It looks very nice on you!', 'Σας πάει πολύ!', "Thank you. I'll take it.", ["Thank you. I'll steal it.", 'Το «steal» σημαίνει «κλέβω»! Για το «θα το πάρω» λέμε «I\'ll take it».'], ['Thank you. I took a bus.', 'Αυτό σημαίνει «πήρα λεωφορείο». Για το «θα το πάρω» λέμε «I\'ll take it».']],
  ] },
  { level: 'A2', place: 'Στο ξενοδοχείο', turns: [
    ['Good evening. Do you have a booking?', 'Καλησπέρα σας. Έχετε κάνει κράτηση;', 'Yes, for two nights.', ['Yes, I have a book.', 'Το «book» ως ουσιαστικό είναι το βιβλίο. Το «booking» είναι η κράτηση.'], ['Yes, I am cooking.', 'Το «cooking» είναι το μαγείρεμα. Το «booking» είναι η κράτηση.']],
    ['Can I see your passport, please?', 'Μπορώ να δω το διαβατήριό σας, παρακαλώ;', 'Of course. Here it is.', ['Of course. I can see it.', 'Αυτό σημαίνει «το βλέπω». Όταν το δίνεις, λες «Here it is».'], ['No, I came by plane.', 'Δεν σε ρωτούν πώς ήρθες. Ζητούν το διαβατήριό σου.']],
    ['Your room is on the third floor.', 'Το δωμάτιό σας είναι στον τρίτο όροφο.', 'Is there a lift?', ['Is there a left?', 'Το «left» σημαίνει «αριστερά». Το ασανσέρ είναι «lift».'], ['Is the floor clean?', 'Εδώ το «floor» είναι ο όροφος και όχι το πάτωμα.']],
    ['Breakfast is from seven to ten.', 'Το πρωινό σερβίρεται από τις επτά ως τις δέκα.', 'Perfect. Where is it served?', ['Perfect. I eat seven to ten.', 'Έτσι λες ότι τρως επτά με δέκα! Το «from seven to ten» είναι η ώρα.'], ['Perfect. Good morning.', 'Είναι βράδυ. Μια φυσική ερώτηση εδώ είναι πού σερβίρεται.']],
  ] },
  { level: 'A2', place: 'Στον γιατρό', turns: [
    ['What seems to be the problem?', 'Ποιο είναι το πρόβλημα;', 'I have a sore throat.', ['I am a sore throat.', 'Για όσα μας πονάνε λέμε «I have» και όχι «I am».'], ['No problem, thanks.', 'Αυτό σημαίνει «κανένα πρόβλημα». Εδώ εξηγούμε τι μας πονάει.']],
    ['How long have you had it?', 'Πόσο καιρό το έχετε;', 'For three days.', ['Three metres.', 'Το «How long» εδώ ρωτάει για χρόνο, όχι για μήκος.'], ['Since three days.', 'Για διάρκεια λέμε «for». Το «since» θέλει την αρχή: «since Monday».']],
    ['Do you have a fever?', 'Έχετε πυρετό;', 'Yes, a little.', ['Yes, two of them.', 'Τον πυρετό δεν τον μετράμε. Λέμε «a little», δηλαδή «λίγο».'], ['Yes, I have a favour.', 'Το «favour» είναι η χάρη. Ο πυρετός είναι «fever».']],
    ['Take this medicine twice a day.', 'Πάρτε αυτό το φάρμακο δύο φορές την ημέρα.', 'Before or after food?', ['I will take two days.', 'Το «twice a day» σημαίνει «δύο φορές την ημέρα» και όχι «δύο μέρες».'], ['I eat twice medicine.', 'Για φάρμακα λέμε «take». Μια χρήσιμη ερώτηση είναι αν το παίρνεις πριν ή μετά το φαγητό.']],
  ] },
  { level: 'B1', place: 'Ένα παράπονο στο ξενοδοχείο', turns: [
    ['Reception, how can I help?', 'Υποδοχή, πώς μπορώ να βοηθήσω;', "I'm afraid the shower isn't working.", ["I'm afraid of the shower.", 'Αυτό σημαίνει «φοβάμαι το ντους»! Το «I\'m afraid» χωρίς «of» σημαίνει «δυστυχώς».'], ["The shower doesn't have a job.", 'Για μηχανήματα, το «work» σημαίνει «λειτουργώ» και όχι «έχω δουλειά».']],
    ["I'm sorry about that. Since when?", 'Λυπάμαι πολύ. Από πότε;', 'Since we arrived yesterday.', ['For we arrived yesterday.', 'Για την αρχή λέμε «since». Το «for» θέλει διάρκεια: «for two days».'], ['Until yesterday.', 'Το «until» σημαίνει «μέχρι». Εδώ λέμε από πότε άρχισε, άρα «since».']],
    ['I can send someone in an hour.', 'Μπορώ να στείλω κάποιον σε μία ώρα.', 'Could you send someone sooner?', ['Send someone now!', 'Κατανοητό, αλλά απότομο. Το «Could you…?» είναι ευγενικό και φέρνει καλύτερο αποτέλεσμα.'], ['Could you send someone later?', 'Το «later» σημαίνει «αργότερα». Εσύ το θέλεις πιο γρήγορα: «sooner».']],
    ['We could also move you to another room.', 'Θα μπορούσαμε και να σας αλλάξουμε δωμάτιο.', 'That would be great, thank you.', ['That would be a great room, thank.', 'Λέμε «thank you» και όχι σκέτο «thank».'], ['I would be moved to tears.', 'Αυτό σημαίνει ότι θα συγκινηθείς μέχρι δακρύων! Για να δεχτείς, λες «That would be great».']],
  ] },
];

// Groups of words that belong together.
export const GROUPS = [
  ['ζώα', [['cat', 'γάτα'], ['horse', 'άλογο'], ['cow', 'αγελάδα'], ['lion', 'λιοντάρι'], ['rabbit', 'κουνέλι']]],
  ['πράγματα που τρώμε', [['bread', 'ψωμί'], ['cheese', 'τυρί'], ['apple', 'μήλο'], ['rice', 'ρύζι'], ['tomato', 'ντομάτα']]],
  ['ρούχα', [['dress', 'φόρεμα'], ['coat', 'παλτό'], ['socks', 'κάλτσες'], ['trousers', 'παντελόνι'], ['scarf', 'κασκόλ']]],
  ['μέσα μεταφοράς', [['train', 'τρένο'], ['bus', 'λεωφορείο'], ['plane', 'αεροπλάνο'], ['ship', 'πλοίο'], ['bicycle', 'ποδήλατο']]],
  ['συγγενείς', [['mother', 'μητέρα'], ['father', 'πατέρας'], ['son', 'γιος'], ['daughter', 'κόρη'], ['grandmother', 'γιαγιά']]],
  ['χρώματα', [['red', 'κόκκινο'], ['blue', 'μπλε'], ['green', 'πράσινο'], ['yellow', 'κίτρινο'], ['black', 'μαύρο']]],
  ['μέρες της εβδομάδας', [['Monday', 'Δευτέρα'], ['Friday', 'Παρασκευή'], ['Sunday', 'Κυριακή'], ['Tuesday', 'Τρίτη'], ['Saturday', 'Σάββατο']]],
  ['μέρη του σώματος', [['leg', 'πόδι'], ['ear', 'αυτί'], ['hand', 'χέρι'], ['nose', 'μύτη'], ['tooth', 'δόντι']]],
  ['πράγματα του σπιτιού', [['sofa', 'καναπές'], ['window', 'παράθυρο'], ['kitchen', 'κουζίνα'], ['bathroom', 'μπάνιο'], ['door', 'πόρτα']]],
  ['λέξεις για τον καιρό', [['rain', 'βροχή'], ['snow', 'χιόνι'], ['wind', 'άνεμος'], ['storm', 'καταιγίδα'], ['cloud', 'σύννεφο']]],
];

// Hour, minutes, how it is said, and what that means.
export const TIMES = [
  [3, 0, "three o'clock", 'τρεις ακριβώς'], [8, 0, "eight o'clock", 'οκτώ ακριβώς'], [11, 0, "eleven o'clock", 'έντεκα ακριβώς'],
  [7, 30, 'half past seven', 'επτά και μισή'], [1, 30, 'half past one', 'μία και μισή'], [10, 30, 'half past ten', 'δέκα και μισή'],
  [5, 15, 'a quarter past five', 'πέντε και τέταρτο'], [9, 15, 'a quarter past nine', 'εννέα και τέταρτο'],
  [3, 45, 'a quarter to four', 'τέσσερις παρά τέταρτο'], [11, 45, 'a quarter to twelve', 'δώδεκα παρά τέταρτο'],
];

export const PACK = ['hat', 'coat', 'gloves', 'scarf', 'glasses', 'book', 'passport', 'ticket', 'key', 'dress', 'shoes', 'gift', 'socks', 'map', 'phone', 'T-shirt'];
// What to pack, what is mentioned only to confuse, what is heard, and what it means.
export const TRIPS = [
  [['coat', 'gloves', 'scarf'], [], 'It is cold there. Take your coat, your gloves and your scarf.', 'Κάνει κρύο εκεί. Πάρε το παλτό, τα γάντια και το κασκόλ σου.'],
  [['hat', 'glasses', 'book'], ['shoes'], 'We are going to the beach. Take your hat, your glasses and a book. You don\'t need shoes!', 'Πάμε στην παραλία. Πάρε το καπέλο, τα γυαλιά σου και ένα βιβλίο. Δεν χρειάζεσαι παπούτσια!'],
  [['passport', 'ticket'], ['key'], "Take your passport and your ticket, but don't take the key.", 'Πάρε το διαβατήριο και το εισιτήριό σου, αλλά μην πάρεις το κλειδί.'],
  [['dress', 'shoes', 'gift'], [], 'There is a party on Saturday. Take a dress, your shoes and a gift.', 'Το Σάββατο έχει πάρτι. Πάρε ένα φόρεμα, τα παπούτσια σου και ένα δώρο.'],
  [['shoes', 'socks', 'map'], ['book'], 'We will walk a lot. Take your shoes, your socks and the map. Leave the book at home.', 'Θα περπατήσουμε πολύ. Πάρε τα παπούτσια, τις κάλτσες σου και τον χάρτη. Άφησε το βιβλίο στο σπίτι.'],
  [['phone', 'T-shirt'], ['coat'], "Take your phone and a T-shirt. It is hot, so you don't need a coat.", 'Πάρε το κινητό σου και ένα μπλουζάκι. Κάνει ζέστη, γι’ αυτό δεν χρειάζεσαι παλτό.'],
];

// Level, sentence, the wrong word, the right one, what it means, why.
export const MISTAKES = [
  ['A1', 'She have a red car.', 'have', 'has', 'Έχει ένα κόκκινο αυτοκίνητο.', 'Με το «she», το «he» και το «it» λέμε «has».'],
  ['A1', 'I have two child.', 'child.', 'children.', 'Έχω δύο παιδιά.', 'Το ένα παιδί είναι «child», τα πολλά «children».'],
  ['A1', 'He drink coffee every day.', 'drink', 'drinks', 'Πίνει καφέ κάθε μέρα.', 'Με το «he» το ρήμα παίρνει «s»: «drinks».'],
  ['A1', 'We is from Greece.', 'is', 'are', 'Είμαστε από την Ελλάδα.', 'Με το «we» λέμε «are».'],
  ['A1', 'I would like a apple.', 'a', 'an', 'Θα ήθελα ένα μήλο.', 'Πριν από φωνήεν το «a» γίνεται «an».'],
  ['A1', 'See you in Monday.', 'in', 'on', 'Τα λέμε τη Δευτέρα.', 'Με τις μέρες λέμε «on».'],
  ['A2', 'Yesterday I go to the market.', 'go', 'went', 'Χθες πήγα στην αγορά.', 'Το «yesterday» δείχνει παρελθόν, άρα λέμε «went».'],
  ['A2', "She didn't saw the film.", 'saw', 'see', 'Δεν είδε την ταινία.', 'Μετά το «didn\'t» το ρήμα μένει απλό: «see».'],
  ['A2', 'My brother is taller from me.', 'from', 'than', 'Ο αδελφός μου είναι πιο ψηλός από μένα.', 'Στις συγκρίσεις το «από» είναι «than».'],
  ['A2', 'How many water do you drink?', 'many', 'much', 'Πόσο νερό πίνεις;', 'Το νερό δεν το μετράμε ένα ένα, άρα λέμε «much».'],
  ['A2', 'I am cook dinner now.', 'cook', 'cooking', 'Μαγειρεύω βραδινό τώρα.', 'Για κάτι που γίνεται τώρα λέμε «am cooking».'],
  ['A2', 'We are going to visiting Rome.', 'visiting', 'visit', 'Θα επισκεφτούμε τη Ρώμη.', 'Μετά το «going to» το ρήμα μένει απλό: «visit».'],
  ['B1', 'I have lived here since ten years.', 'since', 'for', 'Μένω εδώ δέκα χρόνια.', 'Τα δέκα χρόνια είναι διάρκεια, άρα λέμε «for».'],
  ['B1', 'Call me when you will arrive.', 'will', '', 'Πάρε με τηλέφωνο όταν φτάσεις.', 'Μετά το «when» δεν μπαίνει «will», ακόμα κι όταν μιλάμε για το μέλλον.', 'Call me when you arrive.'],
  ['B1', 'You should to see a doctor.', 'to', '', 'Θα ήταν καλό να δεις έναν γιατρό.', 'Μετά το «should» δεν μπαίνει «to».', 'You should see a doctor.'],
  ['B1', 'I used to lived in a village.', 'lived', 'live', 'Παλιά έμενα σε χωριό.', 'Μετά το «used to» το ρήμα μένει απλό: «live».'],
  ['B1', 'I am agree with you.', 'am', '', 'Συμφωνώ μαζί σου.', 'Το «agree» είναι ήδη ρήμα. Δεν χρειάζεται το «am».', 'I agree with you.'],
  ['B1', 'This cheese is make in Crete.', 'make', 'made', 'Αυτό το τυρί φτιάχνεται στην Κρήτη.', 'Για το «φτιάχνεται» λέμε «is made».'],
  ['B2', 'I look forward to see you.', 'see', 'seeing', 'Ανυπομονώ να σε δω.', 'Μετά το «look forward to» το ρήμα παίρνει «-ing».'],
  ['B2', 'He said me that he was tired.', 'said', 'told', 'Μου είπε ότι ήταν κουρασμένος.', 'Όταν λέμε σε ποιον, βάζουμε «told».'],
  ['B2', 'She gave me some useful advices.', 'advices.', 'advice.', 'Μου έδωσε μερικές χρήσιμες συμβουλές.', 'Το «advice» δεν παίρνει ποτέ «s», ακόμα κι όταν οι συμβουλές είναι πολλές.'],
  ['B2', 'We went out despite of the rain.', 'of', '', 'Βγήκαμε παρά τη βροχή.', 'Το «despite» δεν παίρνει ποτέ «of».', 'We went out despite the rain.'],
  ['B2', 'I wish I have more time.', 'have', 'had', 'Μακάρι να είχα περισσότερο χρόνο.', 'Μετά το «I wish» ο χρόνος πάει ένα βήμα πίσω: «had».'],
  ['B2', 'The man which called is my uncle.', 'which', 'who', 'Ο άντρας που τηλεφώνησε είναι ο θείος μου.', 'Για ανθρώπους λέμε «who».'],
];
