
const categorizedBooks = [
  {
    category: "Mindfullness & Stress Management",
    books: [
      { title: "The Power of Now", image: "https://th.bing.com/th/id/R.f2ff92d1acec13446b566238c766ec6c?rik=vTKozct2V2VWpQ&riu=http%3a%2f%2fmedia1.popsugar-assets.com%2ffiles%2f2014%2f01%2f02%2f094%2fn%2f1922441%2feac652069cfc8bc2_9780968236406.jpg.xxxlarge%2fi%2fPower-Now.jpg&ehk=i%2fRzPLnN%2b8jd%2bNg9TB%2byVuMLrGTMtIs4SG4kToaYqHA%3d&risl=&pid=ImgRaw&r=0", pdf: "https://drive.google.com/file/d/0B_pxydvD-SjhQnR4bk96YUJsaVE/view?resourcekey=0-kMKtWaVWq1q974t-qQwc0Q" },
      { title: "10% Happier", image: "https://4.bp.blogspot.com/---H4unNtFpQ/Wm5Ga5XZVCI/AAAAAAAACw4/uESB3fU-cGE0SHu2jseU5akd2teYoXc6wCLcBGAs/s1600/10%2525%2BHappier%2BCover.jpg", pdf: "https://icrrd.com/public/media/15-05-2021-13031510-percent-Happier-Dan-Harris.pdf" },
      { title: "The Miracle of Mindfulness", image: "https://th.bing.com/th/id/OIP.emN57LGXjiyb_ebdvu6MCgHaMO?rs=1&pid=ImgDetMain", pdf: "https://dn790000.ca.archive.org/0/items/ThichNhatHanhTheArtOfPower58pp/Thich%20Nhat%20Hanh%20-%20The%20Miracle%20of%20Mindfulness%20%28158p%29.pdf" },
      { title: "Mindfulness in Plain English", image: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781614293965/the-mindfulness-in-plain-english-journal-9781614293965_hr.jpg", pdf: "https://archive.org/details/mindfulness-in-plain-english-bhante-gunaratana/page/61/mode/1up" },
      { title: "Radical Acceptance", image: "https://th.bing.com/th/id/OIP.Gu674FmLSddEAF_D0rJPxgHaL6?rs=1&pid=ImgDetMain", pdf: "https://archive.org/details/tarabrachradicalacceptanceembracingyourlifewiththeheartofabuddhabantam2004/page/n1/mode/1up" },
      { title: "Wherever You Go, There You Are", image: "https://m.media-amazon.com/images/I/81YGcWlDmUL.jpg", pdf: "https://archive.org/details/whereveryougothe0000kaba_z6w9" },
    ],
  },
  {
    category: "Overcoming Anxiety",
    books: [
      { title: "Feeling Good", image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1440657672i/46674.jpg", pdf: "https://archive.org/details/feeling-good-the-new-mood-therapy" },
      { title: "The Anxiety and Phobia Workbook", image: "https://i5.walmartimages.com/asr/f6e4f400-59b1-4231-89d0-27c0da697c0f.4d8ee5074356f48493996a18c24d8ca6.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff", pdf: "https://www.aspirecounselingsolutions.com/storage/app/media/Resources/Self-Talk.pdf" },
      { title: "Rewire Your Anxious Brain", image: "https://m.media-amazon.com/images/I/61vcLvZZMBL._SL500_.jpg", pdf: "https://ia801609.us.archive.org/30/items/rewire-your-anxious-brain/Rewire%20Your%20Anxious%20Brain.pdf" },
      { title: "Unwinding Anxiety", image: "https://th.bing.com/th/id/OIP.egrUNVA9-_ocD-1qAJ1fKgAAAA?rs=1&pid=ImgDetMain", pdf: "https://cdn.bookey.app/files/pdf/book/en/unwinding-anxiety.pdf" },
      { title: "The Worry Trick", image: "https://www.forewordreviews.com/books/covers/the-worry-trick.jpg", pdf: "https://cdn.bookey.app/files/pdf/book/en/the-worry-trick.pdf" },
      { title: "Dare", image: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1442612671i/26452130._UY500_SS500_.jpg", pdf: "https://archive.org/details/mc-donagh-barry-dare-the-new-way-to-end-anxiety-and-stop-panic-attacks-fast-bmd-" },
    ],
  },
  {
    category: "Managing Change",
    books: [
      { title: "Who Moved My Cheese?", image: "https://cdn2.penguin.com.au/covers/original/9780091816971.jpg", pdf: "https://ia600308.us.archive.org/5/items/WhoMovedMyCheese_201606/who%20moved%20my%20cheese.pdf" },
      { title: "Switch", image: "https://th.bing.com/th/id/OIP.pRk1kJgIXHNCIX_jmsHZbAHaKo?rs=1&pid=ImgDetMain", pdf: "https://archive.org/details/switchhowtochang00heat/page/n11/mode/2up" },
      { title: "Transitions", image: "https://m.media-amazon.com/images/I/81o+6Q-hL+L._SL1500_.jpg", pdf: "https://zlib.pub/book/transitions-making-sense-of-lifes-changes-1b5g1g5e7hs0" },
      { title: "Life After Life", image: "https://th.bing.com/th/id/OIP.n5Ief8Lrpq7UEq7Tr0VoYAAAAA?rs=1&pid=ImgDetMain", pdf: "https://ia601005.us.archive.org/33/items/raymondmoodylifeafterlife_201907/Raymond%20Moody%20-%20Life%20After%20Life.pdf" },
      { title: "The Dip", image: "https://th.bing.com/th/id/OIP.AVntQIKE_8iJdxocW-4UmAHaKB?w=1000&h=1354&rs=1&pid=ImgDetMain", pdf: "https://www.pdfdrive.to/dl/the-dip-a-little-book-that-teaches-you-when-to-quit-and-when-to-stick" },
      { title: "Necessary Endings", image: "https://cdn.ramseysolutions.net/daveramsey.com/media/store/products/books/necessary-endings-front.jpg", pdf: "https://readingraphics.com/book-summary-necessary-endings/" },
    ],
  },
  {
    category: "Emotional Well-being",
    books: [
      { title: "Emotional Agility", image: "https://th.bing.com/th/id/OIP.n5Ief8Lrpq7UEq7Tr0VoYAAAAA?rs=1&pid=ImgDetMain", pdf: "https://cdn.bookey.app/files/pdf/book/en/emotional-agility.pdf" },
      { title: "Permission to Feel", image: "https://www.yumpu.com/en/image/facebook/64209090.jpg", pdf: "https://archive.org/details/giftsofimperfect0000brow" },
      { title: "The Gifts of Imperfection", image: "https://th.bing.com/th/id/R.8d65b8278e1bf4351b44534eb03d5652?rik=th1kqhIz2Pw1bg&riu=http%3a%2f%2frecoverybookstore.com%2fstore%2fproduct_images%2fp%2f038%2fThe_Gifts_of_Imperfection_Book_-_Brene_Brown_-_Front_Cover__28813_zoom.jpg&ehk=YXGenFGKCzpQTC%2fG9AiTkcf7wFRwQ4agdXS7z4eF%2fzI%3d&risl=&pid=ImgRaw&r=0", pdf: "" },
      { title: "Emotional Intelligence", image: "https://images.thenile.io/r1000/9781526633620.jpg", pdf: "https://archive.org/details/emotional-intelligence-why-it-can-matter-more-than-iq-daniel-goleman" },
      { title: "It’s OK That You’re Not OK", image: "https://th.bing.com/th/id/OIP.K5_wear8-xfau-zdk9H8RAHaHa?rs=1&pid=ImgDetMain", pdf: "https://archive.org/details/itsokthatyoureno0000devi/page/n11/mode/1up" },
      { title: "Atlas of the Heart", image: "https://www.ubookstore.com/site/product_images/Atlas-of-the-Heart_Main-1.jpg?resizeid=6&resizeh=1920&resizew=1920", pdf: "https://archive.org/details/atlas-of-the-heart-by-by-bren-23" },
    ],
  },
  {
    category: "Self Discovery",
    books: [
      { title: "The Untethered Soul", image: "https://media.shortform.com/covers/png/the-untethered-soul-cover@8x.png", pdf: "https://dn720003.ca.archive.org/0/items/la-sociedad-del-cansancio-byung-chul-han/The-untethered-soul-the-journey-beyond-yourself.pdf" },
      { title: "You Are a Badass", image: "https://tse1.mm.bing.net/th?id=OIP.qqdFi_R7fbA6_Bll-VjwFQAAAA&pid=Api&P=0&h=180", pdf: "https://archive.org/details/youarebadass0000sinc"},
      { title: "The Four Agreements", image: "https://th.bing.com/th/id/OIP.eKoJxm6NQf68o9c1GtWA_QHaHx?rs=1&pid=ImgDetMain", pdf: "https://irp.cdn-website.com/6b820530/files/uploaded/The%20Four%20Agreements.pdf" },
      { title: "Awaken the Giant Within", image: "https://th.bing.com/th/id/OIP.Ud5_CFagXb8UmG-1emJGrgHaLR?rs=1&pid=ImgDetMain", pdf: "https://ia903200.us.archive.org/17/items/AwakenTheGiantWithin/awaken_the_giant_within.pdf" },
      { title: "The Road Back to You", image: "https://tse3.mm.bing.net/th?id=OIP.u2KYGZnB5o0QHntM66DydgHaHa&pid=Api&P=0&h=180", pdf: "https://archive.org/details/the-road-back-to-you-by-ian-morgan-2016" },
      { title: "The Alchemist", image: "https://th.bing.com/th/id/OIP._Z09kGkAdrMKJsz-Zu4LJwHaKj?rs=1&pid=ImgDetMain", pdf: "https://ia801006.us.archive.org/13/items/OceanofPDF.comTheAlchemist/_OceanofPDF.com_The_Alchemist.pdf" },
    ],
  },
];

export default function BookSection() {
  return (
    <div className="bg-[#FAF0E6] text-[#915D5D] min-h-screen font-serif">
      <div className="bg-[#D6B075] text-center py-10 shadow-lg">
        <h1 className="text-5xl font-extrabold tracking-wide">Calm your Mind!!</h1>
        <h2 className="text-2xl mt-4 font-medium">
          Books that heal, inspire and relax
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 md:gap-6 px-4 md:px-10 py-10">
        {categorizedBooks.map(({ category }, idx) => (
          <button
            key={idx}
            className="bg-[#A96C6C] text-[#FBEBD2] rounded-full px-6 py-3 text-md md:text-lg font-semibold shadow hover:bg-[#915D5D] hover:scale-105 transition-all"
          >
            {category}
          </button>
        ))}
      </div>

      {categorizedBooks.map((section, idx) => (
        <div key={idx} className="px-6 pb-16">
          <h3 className="text-3xl font-bold text-center mt-12 mb-8 underline decoration-[#A96C6C]">
            {section.category}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
            {section.books.map((book, i) => (
              <a
                key={i}
                href={book.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FBEBD2] rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden block"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-64 object-contain"
                />
                <div className="p-4 text-center">
                  <h4 className="text-xl font-semibold">{book.title}</h4>
                  <p className="text-sm mt-1 text-[#915D5D] underline">View PDF</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
