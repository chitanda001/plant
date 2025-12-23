const plantsDB = {
    monstera: {
        title: "龜背芋",
        sci: "Monstera deliciosa",
        img: "image/Monstera 2.webp",
        story: "龜背芋來自墨西哥與巴拿馬的熱帶雨林，是天南星科的巨星。它的名字 'Monstera' 來自拉丁文的「怪獸」，因為它的葉片巨大且形狀奇特。在原產地，它其實是一種會攀爬大樹的藤蔓植物。它獨特的「裂葉」與「穿孔」現象，在植物學上被稱為「開窗（Fenestration）」，目的是為了讓熱帶雨林上層微弱的陽光，能穿透巨大的葉片，照耀到下方的葉子，同時也能減少強風吹襲時的阻力。",
        care: [
            "光照：喜歡明亮的散射光（例如窗邊），絕對不能直曬太陽，否則葉片會燒焦變黑。",
            "水分：它是「寧乾勿濕」的代表。手指插入土裡兩指節深，感覺乾了再澆透。冬天生長緩慢，要減少澆水頻率。",
            "土壤：喜歡疏鬆透氣的介質，建議使用泥炭土混合珍珠石或樹皮。",
            "環境：喜歡溫暖潮濕，夏天可以在葉片周圍噴水增加濕度，但不要讓水積在葉心。"
        ],
        fact: "龜背芋的果實其實可以吃！在原產地被稱為「美味的怪物」。成熟的果實味道像鳳梨加香蕉的混合體，但未成熟時含有草酸鈣結晶，吃了嘴巴會麻痺，千萬別亂試！"
    },
    staghorn: {
        title: "鹿角蕨",
        sci: "Platycerium",
        img: "image/Staghorn 2.jpg",
        story: "鹿角蕨是近年來席捲植栽界的藝術品。它們是附生植物，在大自然中通常長在樹幹或岩壁上，不需要土壤也能存活。它們擁有兩種截然不同的葉片：一是底部圓形、用來包覆根系並蒐集水分養分的「營養葉（臉）」；二是向外延伸、負責繁殖孢子的「孢子葉（手）」，形狀像極了雄鹿的角，因此得名。",
        care: [
            "光照：需要通風極佳且有明亮散射光的環境。通風是養活鹿角蕨的關鍵。",
            "水分：澆水方式很特別，可以直接將整板泡入水中 5-10 分鐘，待水苔吸飽水後再掛回。觸摸底部水苔變乾再澆水。",
            "介質：通常使用水苔包裹，並固定在木板或蛇木板上。",
            "注意：千萬不要把水澆在「臉」（營養葉）的中心，容易導致爛心。"
        ],
        fact: "鹿角蕨的「臉」（營養葉）會隨著時間一層層覆蓋，乾枯了也不要剝掉！那些枯葉會變成天然的腐植質，成為植物自己的養分來源。"
    },
    fiddle: {
        title: "琴葉榕",
        sci: "Ficus lyrata",
        img: "image/Fiddle 2.webp",
        story: "琴葉榕因葉片碩大、前端膨大且呈現提琴形狀而得名。它擁有挺拔的樹幹和深綠色皮革質感的葉片，是歐美室內設計雜誌的常客，能瞬間讓空間充滿高級感。不過，它在園藝界有著「傲嬌」的名號，因為它對環境變化非常敏感。",
        care: [
            "光照：需要非常充足的陽光，建議放在朝南或採光最好的窗邊。光線不足會導致落葉。",
            "水分：土表乾燥後再一次澆透。它非常討厭根部積水，底盤絕對不能留水。",
            "清潔：因為葉片大，容易堆積灰塵影響光合作用，建議每週用濕布輕輕擦拭葉面。",
            "定性：不喜歡被移動。一旦找到適合的位置，就盡量不要再隨意搬動它，否則它會透過「掉葉子」來抗議。"
        ],
        fact: "琴葉榕在野外其實可以長到 12-15 公尺高（約 4-5 層樓）！但在室內盆栽中，它通常會被限制在 2-3 公尺左右。"
    },
    snake: {
        title: "虎尾蘭",
        sci: "Sansevieria",
        img: "image/Snake+Plant 2.jpg",
        story: "如果說有什麼植物是「養不死」的，那一定是虎尾蘭。它的葉片堅硬挺直，帶有像老虎尾巴一樣的斑紋。NASA 的研究證實，虎尾蘭是淨化空氣的佼佼者，它與大多數植物不同，會在「夜間」吸收二氧化碳並釋放氧氣，因此非常適合放在臥室。",
        care: [
            "光照：極度耐陰，也可以全日照。基本上家裡任何角落它都能活。",
            "水分：極度耐旱。這是它唯一的弱點——怕水太多。一個月澆水 1-2 次即可，冬天甚至可以完全斷水。",
            "溫度：雖然強健，但它怕冷。冬天氣溫低於 10 度時建議移入室內。",
            "施肥：對肥料需求極低，一年施一次長效肥就足夠。"
        ],
        fact: "在日本，虎尾蘭被認為具有「斬妖除魔」的風水作用，因為它的葉子像劍一樣銳利，適合放在玄關或門口擋煞。"
    },
    pearls: {
        title: "綠之鈴",
        sci: "Senecio rowleyanus",
        img: "image/Pearls 2.jpg",
        story: "綠之鈴（又稱佛珠）是一種外型極為討喜的多肉植物。它的葉子演化成一顆顆圓潤飽滿的小珠子，串在細長的莖上，像極了綠色的珍珠項鍊。這種特殊的球狀葉片是為了減少水分蒸發，以適應原本乾旱的生長環境。",
        care: [
            "光照：喜歡明亮的散射光，也可以接受早晨溫和的直射光。光線不足會讓珠子變瘦、間距變長。",
            "水分：它是多肉植物，一定要等土乾透再澆水。可以觀察珠子上的「透明窗」（一條細細的線），如果窗縮起來代表缺水。",
            "通風：非常怕悶熱潮濕。夏天是它的休眠期，要嚴格控水並保持通風，否則容易整串爛掉。",
            "位置：最適合種在吊盆中，讓枝條自然垂墜下來。"
        ],
        fact: "綠之鈴每顆珠子上都有一條細細的「透明線」，那其實是它的「窗戶」！陽光可以透過這個窗戶進入葉片內部進行光合作用，是超高科技的生存構造。"
    },
    rubber: {
        title: "印度橡膠樹",
        sci: "Ficus elastica",
        img: "image/Rubber+Tree 2.jpg",
        story: "印度橡膠樹以其厚實、深黑綠色且帶有光澤的葉片聞名，給人一種沉穩、現代的感覺。它的嫩葉剛長出來時包覆著紅色的托葉，展開後托葉脫落，紅綠對比非常美麗。在塑膠還沒發明前，人們確實會割開它的樹皮採集白色的乳汁來製作橡膠。",
        care: [
            "光照：喜歡充足的陽光，光線越好，葉片的光澤度越黑亮。耐陰性尚可，但長期缺光會徒長。",
            "水分：等到土壤表面乾了再澆透。它比琴葉榕耐旱一點，但也不能長期缺水。",
            "修剪：生長速度快，可以透過「打頂」（剪掉頂芽）來促進分枝，讓樹型更茂密。",
            "清潔：葉片容易吸附落塵，定期用濕布擦拭可以讓它維持像上了蠟一樣的光澤。"
        ],
        fact: "如果你修剪橡膠樹，傷口會流出白色的黏稠乳汁。那個乳汁含有乳膠成分，皮膚敏感的人接觸到可能會發癢，建議修剪時戴手套。"
    }
};

const modal = document.getElementById('modal-overlay');
const mImg = document.getElementById('m-img');
const mTitle = document.getElementById('m-title');
const mSci = document.getElementById('m-sci');
const mStory = document.getElementById('m-story');
const mCare = document.getElementById('m-care');
const mFact = document.getElementById('m-fact');

function openModal(key) {
    const data = plantsDB[key];
    if (!data) return;

    mImg.src = data.img;
    mTitle.innerText = data.title;
    mSci.innerText = data.sci;
    mStory.innerText = data.story;
    mFact.innerText = data.fact;

    // 清空並重新生成照顧列表
    mCare.innerHTML = '';
    data.care.forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        mCare.appendChild(li);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // 禁止背景捲動
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // 恢復背景捲動
}

// 點擊背景關閉
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});