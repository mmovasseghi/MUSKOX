export const ids = ["arrival", "instinct", "signature", "journey", "creation", "vault", "contact"];
export const stories = {
  en: [
    ["Arrival", "MUSKOX", "I’m Mohammad Sina Movasseghi Nezhad. I lead technology at Weket. MUSKOX is my personal mark."],
    ["Instinct", "Hold ground", "I chose the musk ox for its protective instinct. Stubborn in a storm, gentle with its own. That’s how I try to lead."],
    ["The signature", "One letter", "The horns trace an M. I see three names in that shape. Mohammad, Movasseghi, and the one I chose for this world, MUSKOX."],
    ["The journey", "First lines", "I started programming in 2015. Two years later I was teaching it. Explaining a problem to someone else still changes how I solve it."],
    ["Selected work", "WeSwapX", "At Weket, I led the design and development of WeSwapX from end to end. My work connects what people see on screen with what happens behind each exchange."],
    ["The vault", "Still learning", "Teaching taught me to stay a student. Lately, I’ve been exploring how to work with AI and how to question its answers."],
    ["Collaboration", "Let’s build", "I’m Mohammad Sina Movasseghi Nezhad, CTO at Weket. Have a project in mind? Tell me who it’s for and what you want to change."],
  ],
  fa: [
    ["آغاز", "MUSKOX", "من محمدسینا موثقی‌نژاد هستم، مدیر فناوری وکت. ماسک‌آکس نشان شخصی منه."],
    ["غریزه", "پشت هم", "گاو مشکین رو به‌خاطر غریزه‌ی حمایت از گله انتخاب کردم. وسط طوفان سرسخته و با نزدیک‌هاش مهربونه. دوست دارم برای تیمم همین‌طور باشم."],
    ["نشان من", "یک حرف", "انحنای شاخ‌ها حرف M رو می‌سازه. برای من، این حرف اول سه اسمه. محمد، موثقی و اسمی که برای این دنیا انتخاب کردم، MUSKOX."],
    ["مسیر من", "اولین خط‌ها", "سال ۱۳۹۴ برنامه‌نویسی رو شروع کردم. دو سال بعد تدریس می‌کردم. هنوز هم وقتی مسئله‌ای رو برای کسی توضیح می‌دم، راه تازه‌ای برای حلش پیدا می‌کنم."],
    ["پروژه منتخب", "WeSwapX", "در وکت، طراحی و توسعه‌ی WeSwapX رو از ابتدا تا انتها به عهده داشتم. از چیزی که کاربر روی صفحه می‌بینه تا اتفاقاتی که پشت هر تبادل می‌افته."],
    ["گنجینه", "همیشه شاگرد", "تدریس بهم یاد داد که همیشه شاگرد بمونم. این روزها دارم یاد می‌گیرم چطور با هوش مصنوعی کار کنم و جواب‌هاش رو به چالش بکشم."],
    ["همکاری", "با هم بسازیم", "من محمدسینا موثقی‌نژاد، مدیر فناوری وکت هستم. اگه ایده‌ای برای همکاری داری، برام بنویس قراره برای چه کسی چه چیزی رو تغییر بدیم."],
  ],
};
export type Language = keyof typeof stories;
export const prompts = {
  en: ["Who is Sina?", "Why a musk ox?", "What is WeSwapX?"],
  fa: ["سینا کیه؟", "چرا گاو مشکین؟", "WeSwapX چیه؟"],
};
