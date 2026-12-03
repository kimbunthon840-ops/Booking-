// ប្រព័ន្ធបកប្រែភាសា (ខ្មែរ / អង់គ្លេស / ចិន)
const translations = {
    km: {
        pageTitle: "ប្រព័ន្ធកក់សំបុត្រឡានក្រុង (គំរូសាកល្បង)",
        headerTitle: "🚌 ប្រព័ន្ធកក់សំបុត្រឡានក្រុង",
        headerSubtitle: "គំរូប្រព័ន្ធស្វែងរកជើងឡាន និងជ្រើសរើសកន្លែងអង្គុយ (សម្រាប់ការសិក្សា)",
        step1Title: "១. ស្វែងរកជើងឡានធ្វើដំណើរ",
        originLabel: "ទីតាំងចេញដំណើរ៖",
        destinationLabel: "ទិសដៅ៖",
        travelDateLabel: "កាលបរិច្ឆេទធ្វើដំណើរ៖",
        searchBtn: "ស្វែងរកជើងឡាន",
        step2Prefix: "២. ជ្រើសរើសជើងឡាន (",
        step2Suffix: ")",
        step3Title: "៣. ជ្រើសរើសកន្លែងអង្គុយ និងបញ្ចូលព័ត៌មាន",
        seatAvailable: "ទំនេរ",
        seatSelected: "បានរើស",
        seatOccupied: "មានអ្នកកក់",
        driverSeat: "កន្លែងអ្នកបើកបរ 🛞",
        passengerTitle: "ព័ត៌មានអ្នកដំណើរ",
        passengerNameLabel: "ឈ្មោះពេញ៖",
        passengerNamePlaceholder: "ឧ. សុខ ដារ៉ា",
        passengerPhoneLabel: "លេខទូរស័ព្ទទំនាក់ទំនង៖",
        passengerPhonePlaceholder: "ឧ. 012 345 678",
        selectedSeatsLabel: "កៅអីបានរើស៖",
        notSelectedYet: "មិនទាន់រើស",
        totalPriceLabel: "តម្លៃសរុបប៉ាន់ស្មាន៖",
        reviewSummaryBtn: "ពិនិត្យសេចក្តីសង្ខេប",
        resetBtn: "🔄 សម្អាតទិន្នន័យកក់សាកល្បង (Reset Data)",
        sameRouteAlert: "សូមជ្រើសរើសទីតាំងចេញដំណើរ និងទិសដៅឱ្យខុសគ្នា!",
        departureTimeLabel: "ម៉ោងចេញដំណើរ៖",
        availableSeatsLabel: "កៅអីទំនេរ៖",
        perPerson: "/ ម្នាក់",
        selectBtn: "ជ្រើសរើស",
        selectedBusTemplate: "ជើងឡាន៖ {company} | ម៉ោង {time} | ផ្លូវ៖ {origin} - {destination}",
        noSeatAlert: "សូមជ្រើសរើសកន្លែងអង្គុយយ៉ាងតិច ១ កៅអី!",
        modalSummaryTitle: "📋 សេចក្តីសង្ខេបការកក់សំបុត្រ",
        modalPassenger: "អ្នកដំណើរ៖",
        modalPhone: "លេខទូរស័ព្ទ៖",
        modalRoute: "ទិសដៅ៖",
        modalDate: "ថ្ងៃធ្វើដំណើរ៖",
        modalCompany: "ក្រុមហ៊ុនឡាន៖",
        modalSeats: "លេខកៅអី៖",
        modalTotal: "ទឹកប្រាក់សរុប៖",
        modalNoteLabel: "សម្គាល់៖",
        modalNoteText: "នេះគ្រាន់តែជាទម្រង់សាកល្បងសម្រាប់ការសិក្សាប៉ុណ្ណោះ មិនមានការទូទាត់ប្រាក់ ឬកក់ពិតប្រាកដឡើយ។",
        confirmDemoBtn: "បញ្ជាក់ការកក់សាកល្បង",
        confirmSuccessTitle: "ការកក់សាកល្បងបានជោគជ័យ!",
        confirmRefLabel: "លេខកូដយោងសាកល្បងរបស់អ្នកគឺ៖",
        confirmSavedText: "កៅអីរបស់អ្នកត្រូវបានកត់ត្រាទុកក្នុង Browser (Local Storage) រួចរាល់ហើយ!",
        doneBtn: "រួចរាល់",
        resetConfirm: "តើអ្នកពិតជាចង់សម្អាតទិន្នន័យកក់សាកល្បងទាំងអស់ ហើយត្រឡប់ទៅសភាពដើមមែនទេ?",
        resetAlert: "ទិន្នន័យសាកល្បងត្រូវបានសម្អាតរួចរាល់!",
        tickerBadge: "📢 ដំណឹងពិសេស",
        tickerItems: [
            "🚌 ស្វាគមន៍មកកាន់ប្រព័ន្ធកក់សំបុត្រឡានក្រុងតាមអ៊ីនធឺណិត — កក់រហ័ស សុវត្ថិភាព និងងាយស្រួល!",
            "🛣️ ជើងឡានពេញនិយម៖ សៀមរាប ➔ ភ្នំពេញ • ភ្នំពេញ ➔ ព្រះសីហនុ • បាត់ដំបង • កំពត",
            "💺 ជ្រើសរើសកៅអី VIP និង Express តាមចិត្ត — Wi-Fi ឥតគិតថ្លៃ និងម៉ាស៊ីនត្រជាក់ត្រជាក់ស្រួល!",
            "⏰ ចេញដំណើរទៀងទាត់រាល់ថ្ងៃ៖ ០៧:៣០ ព្រឹក • ១០:០០ ព្រឹក • ០២:៣០ រសៀល"
        ]
    },
    en: {
        pageTitle: "Bus Ticket Booking System (Demo)",
        headerTitle: "🚌 Bus Ticket Booking System",
        headerSubtitle: "Bus schedule search & seat selection prototype (For educational purposes)",
        step1Title: "1. Search Bus Trips",
        originLabel: "Departure:",
        destinationLabel: "Destination:",
        travelDateLabel: "Travel Date:",
        searchBtn: "Search Buses",
        step2Prefix: "2. Select a Bus (",
        step2Suffix: ")",
        step3Title: "3. Select Seats & Enter Details",
        seatAvailable: "Available",
        seatSelected: "Selected",
        seatOccupied: "Occupied",
        driverSeat: "Driver Seat 🛞",
        passengerTitle: "Passenger Details",
        passengerNameLabel: "Full Name:",
        passengerNamePlaceholder: "e.g. Sok Dara",
        passengerPhoneLabel: "Contact Phone:",
        passengerPhonePlaceholder: "e.g. 012 345 678",
        selectedSeatsLabel: "Selected Seats:",
        notSelectedYet: "None selected",
        totalPriceLabel: "Estimated Total:",
        reviewSummaryBtn: "Review Summary",
        resetBtn: "🔄 Reset Demo Booking Data",
        sameRouteAlert: "Please choose a different departure and destination!",
        departureTimeLabel: "Departure:",
        availableSeatsLabel: "Available Seats:",
        perPerson: "/ person",
        selectBtn: "Select",
        selectedBusTemplate: "Bus: {company} | Time: {time} | Route: {origin} - {destination}",
        noSeatAlert: "Please select at least 1 seat!",
        modalSummaryTitle: "📋 Booking Summary",
        modalPassenger: "Passenger:",
        modalPhone: "Phone:",
        modalRoute: "Route:",
        modalDate: "Travel Date:",
        modalCompany: "Bus Company:",
        modalSeats: "Seat Numbers:",
        modalTotal: "Total Amount:",
        modalNoteLabel: "Note:",
        modalNoteText: "This is only an educational demo form. No real payment or booking is processed.",
        confirmDemoBtn: "Confirm Demo Booking",
        confirmSuccessTitle: "Demo Booking Confirmed!",
        confirmRefLabel: "Your demo reference code is:",
        confirmSavedText: "Your seats have been saved in your browser (Local Storage)!",
        doneBtn: "Done",
        resetConfirm: "Are you sure you want to clear all demo booking data and restore defaults?",
        resetAlert: "Demo booking data has been cleared!",
        tickerBadge: "📢 TRAVEL UPDATES",
        tickerItems: [
            "🚌 Welcome to Cambodia Bus Ticket Booking — Fast, Safe & Easy Seat Selection!",
            "🛣️ Popular Routes: Siem Reap ➔ Phnom Penh • Phnom Penh ➔ Sihanoukville • Battambang • Kampot",
            "💺 Choose Your Favorite VIP & Express Seats — Free Wi-Fi & Comfortable A/C Coaches!",
            "⏰ Daily Departures on Schedule: 07:30 AM • 10:00 AM • 02:30 PM"
        ]
    },
    zh: {
        pageTitle: "巴士车票预订系统（演示版）",
        headerTitle: "🚌 巴士车票预订系统",
        headerSubtitle: "巴士班次查询与选座原型系统（仅供学习演示）",
        step1Title: "1. 查询巴士班次",
        originLabel: "出发地：",
        destinationLabel: "目的地：",
        travelDateLabel: "出行日期：",
        searchBtn: "查询班次",
        step2Prefix: "2. 选择班次（",
        step2Suffix: "）",
        step3Title: "3. 选择座位并填写信息",
        seatAvailable: "可选",
        seatSelected: "已选",
        seatOccupied: "已预订",
        driverSeat: "驾驶位 🛞",
        passengerTitle: "乘客信息",
        passengerNameLabel: "姓名：",
        passengerNamePlaceholder: "例如：陈大明",
        passengerPhoneLabel: "联系电话：",
        passengerPhonePlaceholder: "例如：012 345 678",
        selectedSeatsLabel: "已选座位：",
        notSelectedYet: "尚未选择",
        totalPriceLabel: "预估总价：",
        reviewSummaryBtn: "查看预订摘要",
        resetBtn: "🔄 重置演示预订数据",
        sameRouteAlert: "请选择不同的出发地和目的地！",
        departureTimeLabel: "发车时间：",
        availableSeatsLabel: "剩余座位：",
        perPerson: "/ 人",
        selectBtn: "选择",
        selectedBusTemplate: "班次：{company} | 时间：{time} | 路线：{origin} - {destination}",
        noSeatAlert: "请至少选择 1 个座位！",
        modalSummaryTitle: "📋 预订摘要",
        modalPassenger: "乘客姓名：",
        modalPhone: "联系电话：",
        modalRoute: "行程路线：",
        modalDate: "出行日期：",
        modalCompany: "巴士公司：",
        modalSeats: "座位号：",
        modalTotal: "总金额：",
        modalNoteLabel: "提示：",
        modalNoteText: "此页面仅用于学习演示，不会进行任何真实付款或车票预订。",
        confirmDemoBtn: "确认演示预订",
        confirmSuccessTitle: "演示预订成功！",
        confirmRefLabel: "您的演示参考编号为：",
        confirmSavedText: "您的座位信息已保存在浏览器本地存储（Local Storage）中！",
        doneBtn: "完成",
        resetConfirm: "确定要清除所有演示预订数据并恢复默认设置吗？",
        resetAlert: "演示数据已清除！",
        tickerBadge: "📢 热门公告",
        tickerItems: [
            "🚌 欢迎使用柬埔寨巴士在线订票系统 — 快速、安全、轻松选座！",
            "🛣️ 热门路线：暹粒 ➔ 金边 • 金边 ➔ 西哈努克 • 马德望 • 贡布",
            "💺 自由选择 VIP 与快运座位 — 免费 Wi-Fi 与舒适空调大巴！",
            "⏰ 每日准点发车：上午 07:30 • 上午 10:00 • 下午 02:30"
        ]
    }
};

// ការបកប្រែឈ្មោះខេត្ត/រាជធានីទាំង ២៥
const provinceTranslations = {
    "សៀមរាប": { km: "សៀមរាប", en: "Siem Reap", zh: "暹粒" },
    "ភ្នំពេញ": { km: "ភ្នំពេញ", en: "Phnom Penh", zh: "金边" },
    "កណ្តាល": { km: "កណ្តាល", en: "Kandal", zh: "干拉" },
    "កំពង់ចាម": { km: "កំពង់ចាម", en: "Kampong Cham", zh: "磅湛" },
    "កំពង់ឆ្នាំង": { km: "កំពង់ឆ្នាំង", en: "Kampong Chhnang", zh: "磅清扬" },
    "កំពង់ធំ": { km: "កំពង់ធំ", en: "Kampong Thom", zh: "磅同" },
    "កំពង់ស្ពឺ": { km: "កំពង់ស្ពឺ", en: "Kampong Speu", zh: "实居" },
    "កំពត": { km: "កំពត", en: "Kampot", zh: "贡布" },
    "កែប": { km: "កែប", en: "Kep", zh: "白马" },
    "កោះកុង": { km: "កោះកុង", en: "Koh Kong", zh: "国公" },
    "ក្រចេះ": { km: "ក្រចេះ", en: "Kratie", zh: "桔井" },
    "តាកែវ": { km: "តាកែវ", en: "Takeo", zh: "茶胶" },
    "ត្បូងឃ្មុំ": { km: "ត្បូងឃ្មុំ", en: "Tboung Khmum", zh: "特本克蒙" },
    "បន្ទាយមានជ័យ": { km: "បន្ទាយមានជ័យ", en: "Banteay Meanchey", zh: "班迭棉吉" },
    "បាត់ដំបង": { km: "បាត់ដំបង", en: "Battambang", zh: "马德望" },
    "ប៉ៃលិន": { km: "ប៉ៃលិន", en: "Pailin", zh: "拜林" },
    "ពោធិ៍សាត់": { km: "ពោធិ៍សាត់", en: "Pursat", zh: "菩萨" },
    "ព្រះវិហារ": { km: "ព្រះវិហារ", en: "Preah Vihear", zh: "柏威夏" },
    "ព្រះសីហនុ": { km: "ព្រះសីហនុ", en: "Preah Sihanouk", zh: "西哈努克" },
    "ព្រៃវែង": { km: "ព្រៃវែង", en: "Prey Veng", zh: "波萝勉" },
    "មណ្ឌលគិរី": { km: "មណ្ឌលគិរី", en: "Mondulkiri", zh: "蒙多基里" },
    "រតនគិរី": { km: "រតនគិរី", en: "Ratanakiri", zh: "拉达那基里" },
    "ស្ទឹងត្រែង": { km: "ស្ទឹងត្រែង", en: "Stung Treng", zh: "上丁" },
    "ស្វាយរៀង": { km: "ស្វាយរៀង", en: "Svay Rieng", zh: "柴桢" },
    "ឧត្តរមានជ័យ": { km: "ឧត្តរមានជ័យ", en: "Oddar Meanchey", zh: "奥多棉吉" }
};

// ការបកប្រែព័ត៌មានក្រុមហ៊ុនឡាន និងម៉ោងចេញដំណើរ
const busTranslations = {
    101: {
        company: {
            km: "ក្រុមហ៊ុន វីរៈ ប៊ុនថាំ (VIP)",
            en: "Virak Buntham Express (VIP)",
            zh: "威乐奔腾巴士 (VIP)"
        },
        time: {
            km: "07:30 ព្រឹក",
            en: "07:30 AM",
            zh: "上午 07:30"
        }
    },
    102: {
        company: {
            km: "ក្រុមហ៊ុន ឡារីតា (Express)",
            en: "Larryta Express",
            zh: "拉丽塔快运 (Express)"
        },
        time: {
            km: "10:00 ព្រឹក",
            en: "10:00 AM",
            zh: "上午 10:00"
        }
    },
    103: {
        company: {
            km: "ក្រុមហ៊ុន ហ្គោលដិន បាយ័ន",
            en: "Golden Bayon Express",
            zh: "金巴戎巴士"
        },
        time: {
            km: "02:30 រសៀល",
            en: "02:30 PM",
            zh: "下午 02:30"
        }
    }
};

let currentLang = localStorage.getItem('busBookingLang') || 'km';
if (!translations[currentLang]) {
    currentLang = 'km';
}

function t(key) {
    return translations[currentLang][key] || translations.km[key] || key;
}

function tProvince(provinceKey) {
    const entry = provinceTranslations[provinceKey];
    return entry ? (entry[currentLang] || entry.km) : provinceKey;
}

function getBusCompany(bus) {
    const entry = busTranslations[bus.id];
    return entry ? (entry.company[currentLang] || entry.company.km) : bus.company;
}

function getBusTime(bus) {
    const entry = busTranslations[bus.id];
    return entry ? (entry.time[currentLang] || entry.time.km) : bus.time;
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// កំណត់កាលបរិច្ឆេទថ្ងៃនេះជាលំនាំដើម
document.getElementById('travelDate').valueAsDate = new Date();

// ទិន្នន័យជើងឡានលំនាំដើម
const defaultBuses = [
    { id: 101, company: "ក្រុមហ៊ុន វីរៈ ប៊ុនថាំ (VIP)", time: "07:30 ព្រឹក", price: 12, occupiedSeats: ["A2", "B1", "C3"] },
    { id: 102, company: "ក្រុមហ៊ុន ឡារីតា (Express)", time: "10:00 ព្រឹក", price: 10, occupiedSeats: ["A1", "A4", "D2", "D3"] },
    { id: 103, company: "ក្រុមហ៊ុន ហ្គោលដិន បាយ័ន", time: "02:30 រសៀល", price: 11, occupiedSeats: ["B3", "B4"] }
];

// ទាញទិន្នន័យពី Local Storage (ប្រសិនបើធ្លាប់មានការកក់សាកល្បងពីមុន)
const savedBuses = JSON.parse(localStorage.getItem('busBookingData'));
let sampleBuses = savedBuses || JSON.parse(JSON.stringify(defaultBuses));

const totalSeatsLayout = [
    "A1", "A2", "A3", "A4",
    "B1", "B2", "B3", "B4",
    "C1", "C2", "C3", "C4",
    "D1", "D2", "D3", "D4"
];

let currentSearch = {};
let selectedBus = null;
let selectedSeats = [];
let modalMode = null;
let lastSummaryData = null;
let lastDemoCode = null;

const searchForm = document.getElementById('searchForm');
const busListSection = document.getElementById('busListSection');
const busResults = document.getElementById('busResults');
const bookingSection = document.getElementById('bookingSection');
const seatMap = document.getElementById('seatMap');
const modal = document.getElementById('summaryModal');
const modalBody = document.getElementById('modalBody');

// ផ្លាស់ប្តូរភាសានៅលើទំព័រ
function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('busBookingLang', lang);

    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    ['origin', 'destination'].forEach(selectId => {
        const selectEl = document.getElementById(selectId);
        Array.from(selectEl.options).forEach(option => {
            option.textContent = tProvince(option.value);
        });
    });

    renderTicker();

    if (currentSearch.origin && currentSearch.destination) {
        updateRouteTitle();
        renderBusList();
    }

    if (selectedBus) {
        updateSelectedBusInfo();
        updatePriceSummary();
    }

    if (modal.style.display === 'flex') {
        if (modalMode === 'summary' && lastSummaryData) {
            renderSummaryModal(lastSummaryData);
        } else if (modalMode === 'confirmed' && lastDemoCode) {
            renderConfirmationModal(lastDemoCode);
        }
    }
}

function renderTicker() {
    const tickerTrack = document.getElementById('tickerTrack');
    if (!tickerTrack) return;

    const items = translations[currentLang].tickerItems || translations.km.tickerItems;
    const groupMarkup = items
        .map(text => `<span class="ticker-item">${escapeHtml(text)}</span><span class="ticker-sep" aria-hidden="true">✦</span>`)
        .join('');

    tickerTrack.innerHTML = `
        <div class="ticker-group">${groupMarkup}</div>
        <div class="ticker-group" aria-hidden="true">${groupMarkup}</div>
    `;
}

function updateRouteTitle() {
    document.getElementById('routeTitle').textContent =
        `${tProvince(currentSearch.origin)} ➔ ${tProvince(currentSearch.destination)} (${currentSearch.date})`;
}

function updateSelectedBusInfo() {
    if (!selectedBus) return;
    document.getElementById('selectedBusInfo').textContent = t('selectedBusTemplate')
        .replace('{company}', getBusCompany(selectedBus))
        .replace('{time}', getBusTime(selectedBus))
        .replace('{origin}', tProvince(currentSearch.origin))
        .replace('{destination}', tProvince(currentSearch.destination));
}

// ១. ដំណើរការស្វែងរកជើងឡាន
searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const date = document.getElementById('travelDate').value;

    if (origin === destination) {
        alert(t('sameRouteAlert'));
        return;
    }

    currentSearch = { origin, destination, date };
    updateRouteTitle();

    renderBusList();
    busListSection.classList.remove('hidden');
    bookingSection.classList.add('hidden');
});

// ២. បង្ហាញបញ្ជីជើងឡានគំរូ
function renderBusList() {
    busResults.innerHTML = '';
    sampleBuses.forEach(bus => {
        const availableCount = totalSeatsLayout.length - bus.occupiedSeats.length;
        const div = document.createElement('div');
        div.className = 'bus-item';
        div.innerHTML = `
            <div>
                <h3>${escapeHtml(getBusCompany(bus))}</h3>
                <p>🕒 ${escapeHtml(t('departureTimeLabel'))} <strong>${escapeHtml(getBusTime(bus))}</strong> | 💺 ${escapeHtml(t('availableSeatsLabel'))} <strong>${availableCount}</strong></p>
            </div>
            <div>
                <span class="bus-price">$${bus.price}</span> ${escapeHtml(t('perPerson'))}
                <button class="btn-select" onclick="selectBus(${bus.id})">${escapeHtml(t('selectBtn'))}</button>
            </div>
        `;
        busResults.appendChild(div);
    });
}

// ៣. ជ្រើសរើសជើងឡាន និងបង្ហាញប្លង់កៅអី
function selectBus(busId) {
    selectedBus = sampleBuses.find(b => b.id === busId);
    selectedSeats = [];
    updatePriceSummary();
    updateSelectedBusInfo();

    renderSeatMap();
    bookingSection.classList.remove('hidden');
    bookingSection.scrollIntoView({ behavior: 'smooth' });
}

function renderSeatMap() {
    seatMap.innerHTML = '';
    totalSeatsLayout.forEach(seatCode => {
        const seatBtn = document.createElement('button');
        seatBtn.type = 'button';
        seatBtn.className = 'seat';
        seatBtn.textContent = seatCode;

        if (selectedBus.occupiedSeats.includes(seatCode)) {
            seatBtn.classList.add('occupied');
            seatBtn.disabled = true;
        } else {
            seatBtn.onclick = () => toggleSeat(seatCode, seatBtn);
        }
        seatMap.appendChild(seatBtn);
    });
}

function toggleSeat(seatCode, btnElement) {
    if (selectedSeats.includes(seatCode)) {
        selectedSeats = selectedSeats.filter(s => s !== seatCode);
        btnElement.classList.remove('selected');
    } else {
        selectedSeats.push(seatCode);
        btnElement.classList.add('selected');
    }
    updatePriceSummary();
}

function updatePriceSummary() {
    const seatsText = selectedSeats.length > 0 ? selectedSeats.join(', ') : t('notSelectedYet');
    const total = selectedSeats.length * (selectedBus ? selectedBus.price : 0);
    document.getElementById('selectedSeatsText').textContent = seatsText;
    document.getElementById('totalPriceText').textContent = `$${total}`;
}

function renderSummaryModal(summary) {
    modalMode = 'summary';
    modalBody.innerHTML = `
        <h2>${escapeHtml(t('modalSummaryTitle'))}</h2>
        <div class="summary-list" style="margin-top: 1rem;">
            <p><strong>${escapeHtml(t('modalPassenger'))}</strong> ${escapeHtml(summary.name)}</p>
            <p><strong>${escapeHtml(t('modalPhone'))}</strong> ${escapeHtml(summary.phone)}</p>
            <p><strong>${escapeHtml(t('modalRoute'))}</strong> ${escapeHtml(tProvince(currentSearch.origin))} ➔ ${escapeHtml(tProvince(currentSearch.destination))}</p>
            <p><strong>${escapeHtml(t('modalDate'))}</strong> ${escapeHtml(currentSearch.date)} (${escapeHtml(getBusTime(selectedBus))})</p>
            <p><strong>${escapeHtml(t('modalCompany'))}</strong> ${escapeHtml(getBusCompany(selectedBus))}</p>
            <p><strong>${escapeHtml(t('modalSeats'))}</strong> ${escapeHtml(summary.seats.join(', '))}</p>
            <p><strong>${escapeHtml(t('modalTotal'))}</strong> $${summary.total}</p>
        </div>
        <div class="demo-badge">
            ⚠️ <strong>${escapeHtml(t('modalNoteLabel'))}</strong> ${escapeHtml(t('modalNoteText'))}
        </div>
        <button class="btn-primary" onclick="confirmDemoBooking()">${escapeHtml(t('confirmDemoBtn'))}</button>
    `;
}

function renderConfirmationModal(demoCode) {
    modalMode = 'confirmed';
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 1rem 0;">
            <div style="font-size: 3rem;">✅</div>
            <h2 style="color: #0f766e; margin: 0.5rem 0;">${escapeHtml(t('confirmSuccessTitle'))}</h2>
            <p>${escapeHtml(t('confirmRefLabel'))} <strong>${escapeHtml(demoCode)}</strong></p>
            <div class="demo-badge">
                ${escapeHtml(t('confirmSavedText'))}
            </div>
            <button class="btn-primary" onclick="closeModalAndReset()">${escapeHtml(t('doneBtn'))}</button>
        </div>
    `;
}

// ៤. បង្ហាញសេចក្តីសង្ខេបមុនបញ្ជាក់
document.getElementById('passengerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    if (selectedSeats.length === 0) {
        alert(t('noSeatAlert'));
        return;
    }

    const name = document.getElementById('passengerName').value;
    const phone = document.getElementById('passengerPhone').value;
    const total = selectedSeats.length * selectedBus.price;

    lastSummaryData = {
        name,
        phone,
        seats: [...selectedSeats],
        total
    };

    renderSummaryModal(lastSummaryData);
    modal.style.display = 'flex';
});

// ៥. បញ្ជាក់ការសាកល្បង និងរក្សាទុកក្នុង Local Storage
function confirmDemoBooking() {
    // បញ្ចូលកៅអីដែលទើបរើស ទៅក្នុងបញ្ជីកៅអីដែលមានអ្នកកក់រួច
    selectedBus.occupiedSeats.push(...selectedSeats);

    // រក្សាទុកទិន្នន័យចូលក្នុង Local Storage
    localStorage.setItem('busBookingData', JSON.stringify(sampleBuses));

    lastDemoCode = "DEMO-" + Math.floor(100000 + Math.random() * 900000);
    renderConfirmationModal(lastDemoCode);
}

function closeModalAndReset() {
    modal.style.display = 'none';
    modalMode = null;
    bookingSection.classList.add('hidden');
    selectedBus = null;
    selectedSeats = [];
    renderBusList(); // ធ្វើបច្ចុប្បន្នភាពចំនួនកៅអីទំនេរភ្លាមៗ
    document.getElementById('passengerForm').reset();
}

// ៦. ប៊ូតុងសម្អាតទិន្នន័យសាកល្បង (Reset)
document.getElementById('resetBtn').addEventListener('click', function() {
    if (confirm(t('resetConfirm'))) {
        localStorage.removeItem('busBookingData');
        alert(t('resetAlert'));
        location.reload();
    }
});

// បិទផ្ទាំង Modal
document.querySelector('.close-btn').onclick = () => {
    modal.style.display = 'none';
    modalMode = null;
};
window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        modalMode = null;
    }
};

// កំណត់ភាសាលំនាំដើមពេលបើកទំព័រ
setLanguage(currentLang);
