const isNode=typeof process!=='undefined'&&!!process.versions?.node
let locale = isNode ? 'en' : 'fa'

export function setLocale(code) {
  locale = code === 'en' ? 'en' : 'fa'
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.lang = locale
    root.dataset.lang = locale
  }
}

export function getLocale() {
  return locale
}

export function isFa() {
  return locale === 'fa'
}

const exact = {
  // Brand & App
  'Strada': 'RS Driver',
  'STRADA': 'RS DRIVER',
  'Passo Sera': 'جاده کوهستانی پَسّو سرا',
  'Strada driving game': 'بازی رانندگی RS Driver',

  // Loading & Boot
  'Opening the route': 'در حال باز کردن مسیر',
  'Loading the landscape': 'در حال بارگذاری چشم‌انداز',
  'Preparing the road': 'در حال آماده‌سازی جاده',
  'Preparing the light': 'در حال آماده‌سازی نورپردازی',
  'Ready at Lago di Sera': 'آماده در دریاچه سِرا',
  'Starting grid': 'خط شروع',
  'WebGL 2 is unavailable. Enable graphics acceleration in your browser and refresh this page.': 'WebGL 2 در دسترس نیست. شتاب‌دهنده گرافیکی دستگاه خود را فعال کنید.',
  'Graphics paused. Waiting for the browser to restore WebGL.': 'گرافیک متوقف شد. در انتظار بازیابی WebGL...',
  'The game could not load. ': 'بازی بارگذاری نشد. ',
  'Please check the game files and refresh.': 'لطفاً فایل‌های بازی را بررسی کرده و دوباره تلاش کنید.',

  // Plates & Locations
  'Lago di Sera': 'دریاچه سِرا',
  'Bosco Verde': 'جنگل سبز',
  'San Luca': 'سن لوکا',
  'Val di Rocca': 'دره صخره',
  'Passo delle Aquile': 'گردنه عقاب‌ها',
  'Costa d’Oro': 'ساحل طلایی',
  'Punta Stella': 'دماغه ستاره',
  'Lakeside': 'کنار دریاچه',
  'Old forest': 'جنگل کهن',
  'The villages': 'روستاها',
  'Upper valley': 'دره بالایی',
  'Mountain pass': 'گردنه کوهستان',
  'Sunset coast': 'ساحل غروب',

  // Lookouts
  'Lakeside village': 'روستای کنار دریاچه',
  'Follow the waterfront past the bell tower and stone houses.': 'مسیر ساحلی را از کنار برج ناقوس و خانه‌های سنگی ادامه دهید.',
  'Island fortress': 'دژ جزیره',
  'Look left across the water from the viaduct to Rocca dell’Airone.': 'از روی پل به سمت چپ و دژ روی آب نگاه کنید.',
  'Forest falls': 'آبشار جنگل',
  'The cascade drops into the creek on the right, beyond the timber rail.': 'آبشار در سمت راست و پشت نرده چوبی به نهر می‌ریزد.',
  'San Luca square': 'میدان سن لوکا',
  'Pass the church and fountain in the old centre of San Luca.': 'از کنار کلیسا و آب‌نمای مرکز قدیمی سن لوکا عبور کنید.',
  'Old harbour': 'بندر قدیمی',
  'Look toward the boats and the vaulted boatyard on the left.': 'به قایق‌ها و کارگاه طاق‌دار ساحلی در سمت چپ نگاه کنید.',
  'High viaduct': 'پل مرتفع',
  'Drive out of the trees onto the long crossing above Val di Rocca.': 'از میان درختان خارج شده و از پل طولانی بر فراز دره عبور کنید.',
  'Gondola line': 'خط تله‌کابین',
  'Watch the cabins cross above the snowy pass.': 'عبور کابین‌ها را بر فراز گردنه برفی تماشا کنید.',
  'Observatory': 'رصدخانه',
  'Look left at the moving telescope inside the zinc dome.': 'در سمت چپ تلسکوپ متحرک درون گنبد فلزی را ببینید.',
  'Sunset crossing': 'گذرگاه غروب',
  'Take the elevated curve along Costa d’Oro toward the coast.': 'پیچ مرتفع ساحل طلایی را به سمت دریا دنبال کنید.',
  'Roll into the final bend beside the lighthouse and its turning beacon.': 'وارد پیچ پایانی کنار فانوس دریایی و نور گردان آن شوید.',

  // Menu Titles
  'Pause': 'توقف',
  'Road race': 'مسابقه جاده‌ای',
  'Standings': 'رده‌بندی',
  'Leave race': 'خروج از مسابقه',
  'Settings': 'تنظیمات',
  'Garage': 'گاراژ',
  'Design': 'طراحی و رنگ',
  'Controls': 'کنترل‌ها',
  'The route': 'نقشه مسیر',
  'Scenic starts': 'نقاط دیدنی',
  'Travel': 'سفر به نقطه',
  'Time trial': 'تایم‌ترایل',
  'Finish': 'پایان',
  'Sector times': 'زمان بخش‌ها',
  'Restart': 'شروع مجدد',
  'Leave trial': 'خروج از رکوردگیری',
  'Continue': 'ادامه',
  'End drive?': 'پایان رانندگی؟',
  'Private drive': 'رانندگی خصوصی',
  'Cancel': 'لغو',

  // Pause & Navigation Rows
  'Resume': 'ادامه رانندگی',
  'Change car': 'تغییر خودرو',
  'Saved drive': 'مسیر ذخیره‌شده',
  'Route map': 'نقشه مسیر',
  'Leave time trial': 'خروج از تایم‌ترایل',
  'Photo mode': 'حالت عکاسی',
  'Drive': 'رانندگی',
  'Select': 'انتخاب',
  'Back': 'بازگشت',
  'Done': 'تأیید',
  'Repair': 'تعمیر',
  'Cruise': 'کروز کنترل',
  'Stop cruise': 'توقف کروز',
  'Regroup': 'هم‌گروهی مجدد',
  'End private drive': 'پایان رانندگی خصوصی',
  'Keep driving': 'ادامه رانندگی',
  'End for both': 'پایان برای هر دو',
  'Both drivers will return to solo mode.': 'هر دو راننده به حالت تک‌نفره برمی‌گردند.',
  'You reached the lighthouse. Stay connected while the other car finishes, or end the drive for both cars.': 'به فانوس دریایی رسیدید. منتظر پایان حرکت خودروی دیگر بمانید یا بازی را برای هر دو پایان دهید.',

  // Controls & Touch Guide
  'Accelerate': 'گاز',
  'Brake / Reverse': 'ترمز / دنده عقب',
  'Brake or reverse': 'ترمز یا دنده عقب',
  'Steer': 'فرمان',
  'Steer left': 'چرخش به چپ',
  'Steer right': 'چرخش به راست',
  'Slide left and right to steer': 'برای هدایت به چپ و راست بکشید',
  'Shift down': 'دنده معکوس',
  'Shift up': 'دنده بالا',
  'Handbrake': 'ترمز دستی',
  'Paddles down / up': 'دنده معکوس / بالا',
  'Recover & repair': 'بازیابی و تعمیر',
  'Camera': 'دوربین',
  'Look left / right': 'نگاه به چپ / راست',
  'Look back': 'نگاه به عقب',
  'Toggle HUD': 'نمایش/مخفی HUD',
  'Sound / Next song': 'صدا / آهنگ بعدی',
  'Fullscreen': 'تمام‌صفحه',
  'Controller · Left stick to steer. Triggers for throttle and brake. Right stick to look around or pull it down to look back. LB and RB shift in Paddles mode. A for the handbrake, Y for camera, X for recovery and Menu to pause. In Photo mode, press C to cycle through three exterior views and four cabin views. Use F and G or LB and RB for aperture and focus.': 'دسته بازی · آنالوگ چپ برای فرمان، تریگرها برای گاز و ترمز. آنالوگ راست برای نگاه به اطراف. LB و RB برای تعویض دنده دستی. A ترمز دستی، Y تغییر دوربین، X تعمیر و Menu برای توقف. در حالت عکاسی C زاویه دوربین را تغییر می‌دهد.',
  'Slide the wheel left or right. Release to centre it.': 'فرمان را به چپ یا راست بکشید. رها کنید تا صاف شود.',
  'Hold either direction. Slide between the two buttons to turn.': 'یکی از جهت‌ها را نگه دارید یا انگشت را بین دو دکمه بلغزانید.',
  'Pedals': 'پدال‌ها',
  'Press the tall pedal for power or the wide one to brake. Hold the brake at a stop to reverse. Slide down to ease off.': 'پدال بلند برای گاز و پدال پهن برای ترمز است. در توقف برای دنده عقب نگه دارید. برای فشار کمتر، به پایین بکشید.',
  'Cameras': 'دوربین‌ها',
  'Tap the viewfinder to switch views. Hold the mirror to look behind you.': 'برای تغییر زاویه دید روی آیکون دوربین بزنید. برای نگاه به عقب دکمه آینه را نگه دارید.',
  'Customise': 'شخصی‌سازی',
  'Open Settings and select Touch to move the pedals or change steering and control size.': 'از تنظیمات وارد بخش لمس شوید تا جای پدال‌ها، نوع فرمان و اندازه دکمه‌ها را تغییر دهید.',
  'Tap a damage warning to repair your car. You can also choose Repair from Pause.': 'روی هشدار خرابی بزنید تا خودرو تعمیر شود، یا از منوی توقف گزینه تعمیر را انتخاب کنید.',

  // Garage & Design
  'Twin-turbo flat six': 'شش سیلندر تخت توئین‌توربو',
  'Naturally aspirated V10': 'ده سیلندر تنفس طبیعی',
  'Turbocharged V6': 'شش سیلندر توربوشارژ',
  'Power': 'قدرت',
  'Curb weight': 'وزن خالص',
  'Top speed': 'بیشترین سرعت',
  'Paint': 'رنگ',
  'Rotate': 'چرخش',
  'Colour': 'رنگ بدنه',
  'Livery': 'طرح بدنه',
  'Surface finish': 'نوع پوشش',
  'Wheels': 'رینگ‌ها',
  'Restore original': 'بازگشت به حالت کارخانه',
  'Prev': 'قبلی',
  'Next': 'بعدی',
  'Titanium': 'تیتانیوم',
  'Vermilion': 'قرمز آتشین',
  'Giallo': 'زرد مسابقه‌ای',
  'Alpine': 'سبز آلپاین',
  'Porcelain': 'سفید سرامیکی',
  'Midnight': 'مشکی نیمه‌شب',
  'Riviera': 'آبی ریویرا',
  'Barolo': 'زرشکی بارولو',
  'Plain': 'ساده',
  'Twin stripe': 'نوار دوتایی',
  'Targa': 'مسابقه‌ای',
  'Tricolore': 'سه‌رنگ ایتالیا',
  'Gloss': 'براق',
  'Satin': 'مات ساتین',
  'Pearl': 'صدفی',
  'Factory': 'کارخانه',
  'Silver': 'نقره‌ای',
  'Bronze': 'برنزی',
  'Graphite': 'گرافیتی',

  // Route, Race, Trial, Finish
  'Choose a section to start a new drive there.': 'یک بخش را برای شروع رانندگی جدید انتخاب کنید.',
  'Finish or leave the event to start from a different section.': 'برای شروع از بخش دیگر، ابتدا مسابقه یا تایم‌ترایل فعلی را تمام یا لغو کنید.',
  'Start drive': 'شروع حرکت',
  'Six cars to Punta Stella': 'رقابت شش خودرو تا دماغه ستاره',
  'Start on throttle. The first car across the line wins. Watch for wet braking zones and slower cars in the tunnels.': 'با فشردن گاز مسابقه آغاز می‌شود. اولین خودرویی که از خط پایان بگذرد برنده است. مراقب ترمزهای خیس و ترافیک داخل تونل‌ها باشید.',
  'Start race': 'شروع مسابقه',
  'Difficulty': 'سطح دشواری',
  'Club': 'عادی (باشگاهی)',
  'Pro': 'حرفه‌ای',
  'Back to the start': 'بازگشت به نقطه شروع',
  'This will restart the entire route.': 'با این کار کل مسیر از ابتدا شروع می‌شود.',
  'One road. Six sectors.': 'یک جاده. شش بخش.',
  'Start time trial': 'شروع تایم‌ترایل',
  'Switch to free drive': 'تغییر به رانندگی آزاد',
  'End this race and continue from here in a repaired car.': 'مسابقه را پایان دهید و با خودروی سالم از همین‌جا ادامه دهید.',
  'End this attempt and continue driving from here.': 'این رکوردگیری را پایان دهید و از همین‌جا ادامه دهید.',
  'Continue drive': 'ادامه مسیر',
  'Start a new drive here with your current car and paint.': 'با خودرو و رنگ فعلی از اینجا شروع کنید.',
  'Personal best': 'بهترین رکورد شخصی',
  'Rival': 'رقیب',
  'Best ghost': 'بهترین شبح خودتان',
  'Auto': 'خودکار',
  'Pace car': 'خودروی مبنا',
  'Off': 'خاموش',
  'Winner': 'قهرمان!',
  'New personal best': 'رکورد شخصی جدید!',
  'Drive complete': 'مسیر تکمیل شد',
  'Race again': 'مسابقه مجدد',
  'Free drive': 'رانندگی آزاد',
  'Retry trial': 'تلاش مجدد',
  'Drive again': 'رانندگی مجدد',
  'Distance': 'مسافت',
  'Time': 'زمان',
  'Peak speed': 'بیشترین سرعت',
  'Penalties': 'جریمه‌ها',
  'Overtakes': 'سبقت‌ها',

  // Classification & Sectors
  'Position': 'جایگاه',
  'Free drive': 'رانندگی آزاد',
  'Best run': 'بهترین رکورد',
  'Pace': 'مبنا',
  'You': 'شما',
  'Leader': 'پیشتاز',
  'Level': 'برابر',
  'Pos': 'رتبه',
  'Driver': 'راننده',
  'Car': 'خودرو',
  'Gap': 'فاصله',
  'Result': 'نتیجه',
  'Victory': 'پیروزی',
  '2nd place': 'مقام دوم',
  '3rd place': 'مقام سوم',
  '4th place': 'مقام چهارم',
  '5th place': 'مقام پنجم',
  '6th place': 'مقام ششم',
  'Sector': 'بخش',
  'Total': 'مجموع',
  'Best sectors combined': 'مجموع بهترین بخش‌ها',
  'Gold marks a faster personal sector.': 'رنگ طلایی نشانه ثبت سریع‌ترین بخش شخصی شماست.',

  // Photo Mode
  'Chase': 'تعقیب',
  'Three-quarter': 'سه‌رخ',
  'Nose': 'جلو',
  'Passenger': 'سرنشین',
  'Steering wheel': 'فرمان',
  'Centre console': 'کنسول میانی',
  'Deep focus': 'فوکوس عمیق',
  'Landscape': 'منظره',
  'Wheel': 'فرمان',
  'Dials': 'کیلومترشمار',
  'Selector': 'دنده',
  'Light': 'نور',
  'Save photo': 'ذخیره عکس',
  'Exit': 'خروج',
  'Exposing…': 'در حال ثبت…',
  'Photo saved to Pictures': 'عکس در گالری (Pictures) ذخیره شد',
  'Could not save this photo': 'ذخیره عکس انجام نشد',
  'Aperture': 'دیافراگم',
  'Focus distance': 'فاصله فوکوس',
  'Aperture (F)': 'دیافراگم (F)',
  'Focus distance (G)': 'فاصله فوکوس (G)',
  'Drag to look around': 'برای چرخش نگاه بکشید',
  'Drag to orbit': 'برای چرخش دوربین بکشید',
  'Scroll or pinch to zoom': 'با دو انگشت زوم کنید',

  // Settings Tabs & Options
  'Category': 'دسته‌بندی',
  'Less': 'کمتر',
  'More': 'بیشتر',
  'Video': 'تصویر',
  'Driving': 'رانندگی',
  'View': 'نمایش',
  'Audio': 'صدا',
  'Touch': 'لمس',
  'Graphics': 'کیفیت گرافیک',
  'Higher detail draws more distant trees, rocks and road furniture.': 'جزئیات بالاتر درختان، صخره‌ها و تجهیزات جاده در دوردست را نمایش می‌دهد.',
  'Adaptive resolution': 'وضوح تطبیقی',
  'Adjust resolution while driving to keep the picture moving smoothly.': 'وضوح تصویر را هنگام حرکت تنظیم می‌کند تا فریم‌ریت روان بماند.',
  'Frame limit': 'محدودیت فریم',
  'Display follows your screen’s refresh rate.': 'نرخ نوسازی با صفحه نمایش شما هماهنگ می‌شود.',
  'Motion blur': 'تاری حرکت',
  'Soften the road and scenery at speed.': 'ایجاد حس سرعت روی جاده و مناظر اطراف.',
  'Show FPS': 'نمایش FPS',
  'Display the average frame rate in the corner.': 'میانگین نرخ فریم را در گوشه تصویر نشان می‌دهد.',
  'Use the entire screen when supported by the browser.': 'استفاده از تمام فضای صفحه نمایش در حالت تمام‌صفحه.',
  'Handling': 'فرمان‌پذیری',
  'Tour helps you hold a line. Sport gives the rear wheels more freedom to slide.': 'حالت Tour به حفظ مسیر کمک می‌کند. حالت Sport آزادی بیشتری برای دریفت چرخ‌های عقب می‌دهد.',
  'Transmission': 'گیربکس',
  'Shift manually with paddles or let the gearbox choose.': 'تعویض دنده دستی با پدال‌ها یا حالت تمام‌خودکار.',
  'Road traffic': 'ترافیک جاده',
  'Add passing cars and oncoming traffic in free drive.': 'افزودن خودروهای عبوری در رانندگی آزاد.',
  'Time trial rival': 'رقیب تایم‌ترایل',
  'Follow your best run or the reference car.': 'دنبال کردن بهترین رکورد خودتان یا خودروی مبنا.',
  'Crash camera': 'دوربین تصادف',
  'Briefly slow down the view after a major collision.': 'نمایش کوتاه آهسته هنگام برخورد شدید.',
  'Controller vibration': 'لرزش دسته بازی',
  'Feel steering load and impacts on supported controllers.': 'احساس فشار فرمان و ضربه‌ها در دسته‌های بازی پشتیبانی‌شده.',
  'Choose where to sit. Cycle cameras while driving with C.': 'انتخاب زاویه دید خودرو.',
  'Driver gloves': 'دستکش راننده',
  'Show the driver’s hands in the cockpit.': 'نمایش دستان راننده روی فرمان داخل کابین.',
  'Lighting': 'نورپردازی',
  'Journey changes the sun as you drive the route.': 'در حالت سفر، زاویه خورشید با پیشروی در مسیر تغییر می‌کند.',
  'Choose the time of day, night mode or a continuous day and night cycle.': 'زمان روز، حالت رانندگی در شب یا چرخه خودکار و پیوسته شب و روز را انتخاب کنید.',
  'Headlights': 'چراغ‌های خودرو',
  'Auto turns headlights on at dusk, night, rain and tunnels. Press L while driving.': 'در حالت خودکار، چراغ‌ها در گرگ‌ومیش، شب، باران و تونل روشن می‌شوند. با کلید L تغییر دهید.',
  'Weather': 'آب‌وهوا',
  'Rain changes visibility, track temperature and tyre grip.': 'باران دید، دمای جاده و چسبندگی لاستیک‌ها را تغییر می‌دهد.',
  'Instruments': 'پنل ابزار',
  'Minimal removes the route map and tachometer.': 'حالت مینیمال نقشه و دورموتور را مخفی می‌کند.',
  'Speed & distance': 'واحد سرعت و مسافت',
  'Use miles and mph or kilometres and km/h.': 'انتخاب بین مایل (mph) یا کیلومتر (km/h).',
  'Language': 'زبان / Language',
  'Switch the game interface between Persian and English.': 'تغییر زبان منوها و رابط کاربری بین فارسی و انگلیسی.',
  'Sound': 'صدا',
  'Mute or restore the entire mix.': 'قطع یا وصل کردن تمام صدای بازی.',
  'Engine': 'صدای موتور',
  'Adjust the volume of the car engine and exhaust.': 'تنظیم بلندی صدای موتور و اگزوز خودرو.',
  'Engine & road': 'صدای موتور و جاده',
  'Adjust the engine, traffic, weather and impact sounds.': 'تنظیم بلندی صدای موتور، ترافیک، باران و برخوردها.',
  'Music': 'موسیقی',
  'Set the volume of the in-car soundtrack.': 'تنظیم بلندی صدای موسیقی داخل خودرو.',
  'Sound effects': 'افکت‌های صوتی',
  'Adjust the volume of road, tyres, weather, traffic and menu cues.': 'تنظیم بلندی صدای جاده، لاستیک‌ها، آب‌وهوا، ترافیک و افکت‌های محیطی.',
  'Track': 'قطعه موسیقی',
  'Press N while driving to switch tracks.': 'تغییر قطعه موسیقی در حال پخش.',
  'Steering': 'نوع فرمان',
  'Slide to steer precisely, or hold the left and right buttons.': 'فرمان کشویی دقیق یا دکمه‌های چپ و راست.',
  'Steering travel': 'حساسیت حرکت فرمان',
  'Short needs less thumb movement to reach full lock.': 'حالت کوتاه به حرکت کمتر انگشت برای چرخش کامل نیاز دارد.',
  'Pedal side': 'سمت پدال‌ها',
  'Swap steering and pedals for left-handed driving.': 'جابه‌جایی فرمان و پدال‌ها برای رانندگی چپ‌دست.',
  'Control size': 'اندازه دکمه‌ها',
  'Choose touch targets that fit your hands.': 'انتخاب اندازه مناسب دکمه‌های لمسی.',
  'Visibility': 'شفافیت دکمه‌ها',
  'Set the contrast of the controls over the road.': 'تنظیم وضوح و کنتراست دکمه‌ها روی جاده.',

  // Setting Values & Lock Reasons
  'Off in trial': 'در تایم‌ترایل خاموش است',
  'Off in race': 'در مسابقه خاموش است',
  'Reduced motion': 'حرکت کاهش‌یافته فعال است',
  'Slider only': 'فقط در حالت کشویی',
  'Unavailable': 'در دسترس نیست',
  'Slider': 'کشویی',
  'Buttons': 'دکمه‌ای',
  'Short': 'کوتاه',
  'Standard': 'استاندارد',
  'Long': 'بلند',
  'Small': 'کوچک',
  'Medium': 'متوسط',
  'Large': 'بزرگ',
  'Subtle': 'ملایم',
  'Strong': 'پررنگ',
  'Left': 'چپ',
  'Right': 'راست',
  'Full': 'کامل',
  'Minimal': 'مینیمال',
  'Low': 'پایین',
  'High': 'بالا',
  'X-High': 'بسیار بالا',
  'Ultra': 'فوق‌العاده',
  '60 FPS': '۶۰ فریم',
  '30 FPS': '۳۰ فریم',
  'Display': 'نرخ صفحه',
  'Journey': 'سفر',
  'Afternoon': 'بعدازظهر',
  'Sunset': 'غروب',
  'Night': 'شب',
  'Day / Night': 'چرخه شب و روز',
  'On': 'روشن',
  'Changing': 'متغیر',
  'After rain': 'پس از باران',
  'Rain': 'بارانی',
  'Dry': 'خشک',
  'Wide': 'واید',
  'Hood': 'کاپوت',
  'Bumper': 'سپر',
  'Cockpit': 'کابین',
  'Automatic': 'خودکار',
  'Paddles': 'پدال دنده',
  'Tour': 'تورینگ',
  'Sport': 'اسپرت',

  // HUD & Warnings & Toasts
  'Brake temperature high': 'دمای ترمزها بالاست',
  'Engine damage': 'آسیب به موتور',
  'Wheel damage': 'آسیب به چرخ',
  'Tap to repair': 'برای تعمیر لمس کنید',
  'Press R to repair': 'کلید R برای تعمیر',
  'Car repaired': 'خودرو تعمیر شد',
  'Too fast for that gear': 'سرعت برای این دنده زیاد است',
  'Cruise is off during races': 'کروز کنترل در مسابقه خاموش است',
  'Cruise is off during time trials': 'کروز کنترل در تایم‌ترایل خاموش است',
  'Fullscreen is unavailable in this browser': 'تمام‌صفحه در این مرورگر در دسترس نیست',
  'Hold for rear view': 'برای دید عقب نگه دارید',
  'Change camera': 'تغییر دوربین',
  'Toggle audio': 'قطع/وصل صدا',
  'Route ahead': 'نقشه مسیر پیش‌رو',
  'Set by host': 'تنظیم توسط میزبان',
  ' km': ' کیلومتر',
  ' m': ' متر',
  ' mi': ' مایل',
  ' ft': ' فوت',
  'km/h (metric)': 'کیلومتر (km/h)',
  'mph (imperial)': 'مایل (mph)',
}

export function tr(text) {
  if (locale !== 'fa' || text == null) return text
  const s = String(text)
  if (s in exact) return exact[s]

  // Dynamic patterns
  if (s.startsWith('Recovering in ')) {
    const sec = s.slice('Recovering in '.length).replace(/\s*s$/, '')
    return `بازیابی تا ${sec} ثانیه`
  }
  if (s.startsWith('Impact   +')) {
    const sec = s.slice('Impact   +'.length).replace(/\s*s$/, '')
    return `برخورد   +${sec} ثانیه`
  }
  if (s.startsWith('Car repaired   +')) {
    const sec = s.slice('Car repaired   +'.length).replace(/\s*s$/, '')
    return `خودرو تعمیر شد   +${sec} ثانیه`
  }
  if (s.startsWith('Now playing   /   ')) {
    return 'در حال پخش   /   ' + s.slice('Now playing   /   '.length)
  }
  if (s.endsWith(' tyre burst')) {
    const w = s.slice(0, -' tyre burst'.length)
      .replace('Front left', 'جلو چپ')
      .replace('Front right', 'جلو راست')
      .replace('Rear left', 'عقب چپ')
      .replace('Rear right', 'عقب راست')
    return `ترکیدگی لاستیک ${w}`
  }
  if (s.endsWith(' tyres burst')) {
    const n = s.slice(0, -' tyres burst'.length)
    return `${n} لاستیک ترکیده است`
  }
  if (s.endsWith(' losing pressure')) {
    const w = s.slice(0, -' losing pressure'.length)
      .replace('Front left', 'جلو چپ')
      .replace('Front right', 'جلو راست')
      .replace('Rear left', 'عقب چپ')
      .replace('Rear right', 'عقب راست')
    return `کم‌بادی لاستیک ${w}`
  }
  if (s.startsWith('Sector ')) {
    return s.replace(/^Sector /, 'بخش ').replace(/ s$/, ' ثانیه')
  }
  if (/^\d+ of \d+$/.test(s)) {
    const [a, b] = s.split(' of ')
    return `رتبه ${a} از ${b}`
  }
  if (s.startsWith('vs ')) {
    return 'در برابر ' + tr(s.slice(3))
  }
  if (s.startsWith('Six cars to ')) {
    return 'رقابت شش خودرو تا ' + tr(s.slice('Six cars to '.length))
  }
  if (s.startsWith('Drive all ')) {
    const dist = s.slice('Drive all '.length).split(' to ')[0]
    return `تمام مسیر ${dist} تا دماغه ستاره را در رقابت با زمان طی کنید. ترافیک و کروز کنترل غیرفعال هستند. برخوردها و بازیابی خودرو جریمه زمانی دارند. زمان‌سنج با فشردن گاز شروع می‌شود.`
  }
  if (s.startsWith('Pick up at ')) {
    const rest = s.slice('Pick up at '.length)
    const [dist, tail] = rest.split(' in the ')
    const car = tail ? tail.split('.')[0] : ''
    return `ادامه مسیر از ${dist} با خودروی ${tr(car)}. با خودروی سالم و متوقف در کنار جاده شروع خواهید کرد.`
  }
  if (s.startsWith('Lead  ')) {
    return 'پیشتاز  ' + s.slice('Lead  '.length)
  }
  if (s.startsWith('Next  ')) {
    return 'نفر بعدی  ' + s.slice('Next  '.length)
  }
  if (s.endsWith(' left')) {
    return s.slice(0, -' left'.length) + ' مانده'
  }
  if (s.startsWith('Verona Falco R')) return 'ورونا فالکو R'
  if (s.startsWith('Verona Corsa 6S')) return 'ورونا کورسا 6S'
  if (s.startsWith('Verona Strale 82')) return 'ورونا استراله 82'

  return s
}

