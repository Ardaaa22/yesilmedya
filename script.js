const newsData = [
    {
        id: 1,
        category: "ekonomi",
        categoryLabel: "EKONOMİ & ALTIN",
        title: "Dünya Altın Konseyi Verileri: Türkiye 83 Ton Net Satışla İlk Sırada",
        summary: "2026 raporuna göre Türkiye, merkez bankaları arasında en çok net altın satışı gerçekleştiren ülke konumunda.",
        content: "Dünya Altın Konseyi verilerine göre Türkiye, yılın ilk 10 ayında 83 ton net altın satışıyla dünyada en çok altın satan ülke oldu. Aynı dönemde Rusya 72 ton satış yaparken, Polonya 140 ton ve Çin 129 tonluk net alımlarla rezervlerini artıran ülkeler arasında öne çıktı.",
        time: "GÜNCEL",
        image: "https://plus.unsplash.com/premium_photo-1681487767138-ddf2d67b35c1?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        id: 2,
        category: "savunma",
        categoryLabel: "TÜRKİYE & SİHA",
        title: "Türkiye'nin İHA ve SİHA Sistemleri Küresel Savunma Gündeminde",
        summary: "Bayraktar TB2, Akıncı, TB3 ve Kızılelma gibi yerli platformlar uluslararası alanda yakından takip ediliyor.",
        content: "Türkiye'nin insansız hava aracı teknolojilerinde ulaştığı seviye, operasyonel kabiliyetler ve ihracat anlaşmalarıyla dünya genelinde dikkat çekiyor. Kısa pistli gemilerden iniş-kalkış yapabilen Bayraktar TB3 ve insansız savaş uçağı Kızılelma savunma vizyonunun önemli parçaları arasında yer alıyor.",
        time: "GÜNCEL",
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        category: "ortadogu",
        categoryLabel: "İSRAİL & BAHREYN",
        title: "İsrail ve Bahreyn Hattında Bölgesel Güvenlik ve Deniz Ticareti",
        summary: "Ortadoğu'daki sıcak gelişmeler ve Körfez deniz hatlarındaki riskler Bahreyn ve bölge ülkelerinde alarmı artırıyor.",
        content: "İsrail merkezli çatışmaların bölgesel yansımaları ve deniz ticaret yollarındaki güvenlik endişeleri Basra Körfezi'ndeki hareketliliği artırıyor. Bahreyn ve çevresindeki deniz/hava güvenliği koordinasyonu ile enerji sevkiyatlarının korunması küresel gündemin üst sıralarında yer alıyor.",
        time: "GÜNCEL",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        category: "avrupa",
        categoryLabel: "AVRUPA & PAKİSTAN",
        title: "Avrupa Birliği'nde Savunma ve Enerji Gündemi; Pakistan'da Sınır ve Ekonomi",
        summary: "Avrupa savunma bütçeleri ve sanayi maliyetlerini tartışırken, Pakistan sınır güvenliği ve ekonomik reformlara odaklanıyor.",
        content: "Avrupa Birliği ülkeleri artan enerji maliyetleri, ekonomik yavaşlama ve savunma kapasitesinin güçlendirilmesi konularında ortak adımlar arıyor. Güney Asya'da ise Pakistan hem sınır hattındaki güvenlik operasyonlarını hem de ekonomik denge ve ticaret koridoru çalışmalarını sürdürüyor.",
        time: "GÜNCEL",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        category: "ekonomi",
        categoryLabel: "EKONOMİ & ALTIN",
        title: "Küresel Siyasi Gerilimler ve Ticaret Savaşlarının Piyasalara Etkisi",
        summary: "Büyük güçler arasındaki rekabet, tedarik zincirleri ve merkez bankası adımları küresel ekonomiyi şekillendiriyor.",
        content: "Jeopolitik gerilimler, gümrük ve teknoloji kısıtlamaları ile enerji fiyatlarındaki oynaklık dünya genelinde enflasyon ve büyüme dengelerini etkiliyor. Ülkeler hem stratejik rezervlerini hem de tedarik hatlarını çeşitlendirmeye çalışıyor.",
        time: "GÜNCEL",
        image: "https://plus.unsplash.com/premium_photo-1681487769650-a0c3fbaed85a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        id: 6,
        category: "savunma",
        categoryLabel: "TÜRKİYE & SİHA",
        title: "Yerli Savunma Sanayiinde Çok Katmanlı Kabiliyet ve İhracat Adımları",
        summary: "Hava, kara ve deniz platformlarında yerlilik oranının artması Türkiye'nin stratejik hareket alanını genişletiyor.",
        content: "İnsansız hava araçlarının yanı sıra hava savunma sistemleri, zırhlı araçlar ve deniz platformlarında yürütülen projeler Türkiye'nin savunma sanayiindeki konumunu güçlendiriyor ve uluslararası iş birliklerine zemin hazırlıyor.",
        time: "GÜNCEL",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80"
    }
];

const newsGrid = document.getElementById("newsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

function renderNews(items) {
    newsGrid.innerHTML = "";
    if (items.length === 0) {
        newsGrid.innerHTML = "<p style='color:#4b5563;'>Aradığınız kriterlere uygun haber bulunamadı.</p>";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("article");
        card.className = "news-card";
        card.innerHTML = `
            <div class="news-img" style="background-image: url('${item.image}')"></div>
            <div class="news-body">
                <span class="tag">${item.categoryLabel}</span>
                <h3>${item.title}</h3>
                <p>${item.summary}</p>
                <span class="meta">${item.time}</span>
            </div>
        `;
        card.addEventListener("click", () => openModal(item.title, item.content));
        newsGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const category = btn.dataset.category;
        const filtered = category === "all"
            ? newsData
            : newsData.filter(n => n.category === category);
        renderNews(filtered);
    });
});

searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = newsData.filter(n =>
        n.title.toLowerCase().includes(term) ||
        n.summary.toLowerCase().includes(term)
    );
    renderNews(filtered);
});

function openModal(title, body) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").textContent = body;
    document.getElementById("newsModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("newsModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("newsModal");
    if (event.target === modal) {
        closeModal();
    }
};

document.getElementById("usdRate").textContent = "₺51,20";
document.getElementById("eurRate").textContent = "₺55,27";
document.getElementById("goldRate").textContent = "₺6.125";

renderNews(newsData);
