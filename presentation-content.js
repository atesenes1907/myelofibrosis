// Presentation Text Content for all 40 sections
const presentationTexts = {
    2: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> Bugün size 57 yaşında erkek bir hastayı sunmak istiyorum. <strong>Hasta başağrısı ve yorgunluk şikayeti</strong> ile kliniğimize başvurmuş.</p>
            <p>Fizik muayenede dikkat çeken bulgular şunlar: Hastanın yüzünde <em class="clinical-finding">plethoric</em>, yani kırmızımsı-mor bir renk değişikliği mevcut. Bunun yanında <em class="clinical-finding">splenomegali</em> saptadık.</p>
            <p>Laboratuvar sonuçlarına baktığımızda: <span class="statistic">Hemoglobin 18.5 g/dL</span>, <span class="statistic">hematokrit %55</span>, ve <span class="statistic">trombosit sayısı 580,000/μL</span> olarak gelmiş. Eritropoetin düzeyi beklenenden <em>düşük</em>.</p>
            <p>En önemlisi, moleküler testlerde <em class="key-term">JAK2 V617F mutasyonu pozitif</em> çıkmış. Peki bu bulgular bize ne anlatıyor? Şimdi birlikte bakalım.</p>
        </div>
    `,
    3: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> <em class="key-term">Myeloproliferatif Neoplazmlar</em>, kısaca MPN, <strong>hematopoietik kök hücre kökenli klonal hastalıklardır</strong>.</p>
            <p>Buradaki temel problem nedir? Kemik iliğinde bir veya daha fazla hücre serisinde <em>artmış proliferasyon</em> görülür. Yani hücreler normalden çok daha fazla çoğalır.</p>
            <p>Ve bu fazla üretilen <strong>olgun hücreler periferik kana salınır</strong>. MPN'ler kronik, yani yavaş ilerleyen hastalıklardır. Ancak zaman içinde fibrozis gelişebilir veya akut lösemiye dönüşebilirler.</p>
            <p>Önemli nokta: Bu hastalıklar kök hücre düzeyinde başladığı için, <em>tüm kan hücre serilerini etkileme potansiyeline sahiptir</em>.</p>
        </div>
    `,
    5: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> Dünya Sağlık Örgütü, yani WHO, MPN'leri temel olarak <strong>iki ana gruba ayırır</strong>.</p>
            <p>Birinci grup: <em class="key-term">BCR-ABL1 pozitif</em> MPN'ler. Bu grubun tek üyesi <strong>Kronik Myeloid Lösemi</strong>, kısaca KML'dir.</p>
            <p>İkinci grup: <em class="key-term">BCR-ABL1 negatif</em> MPN'ler. Bu grup üç önemli hastalık içerir:</p>
            <p><strong>Polisitemia Vera</strong> - kısaltması PV, <strong>Esansiyel Trombositemi</strong> - kısaltması ET, ve <strong>Primer Myelofibrozis</strong> - kısaltması PMF.</p>
            <p>Bu sınıflandırma tedavi yaklaşımımızı belirlemede çok önemlidir.</p>
        </div>
    `,
    7: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> MPN'lerin patofizyolojisini anlamak için <em class="key-term">JAK-STAT sinyal yolağını</em> bilmemiz gerekir.</p>
            <p>Normal fizyolojide şöyle çalışır: Bir <strong>sitokin</strong> hücre yüzeyindeki reseptörüne bağlanır. Bu reseptörler <em>JAK proteinleri</em> ile ilişkilidir.</p>
            <p><strong>JAK</strong>, yani Janus Kinase, bir sitoplazmik tirozin kinazdır. Sitokin bağlandığında JAK aktive olur ve <em>STAT proteinlerini fosforile eder</em>.</p>
            <p>Fosforile olan STAT proteinleri <strong>nükleusa girer</strong> ve gen ekspresyonunu düzenler. Böylece hücre proliferasyonu ve farklılaşması kontrol edilir.</p>
            <p>Normal koşullarda bu yolak <em>sıkı bir regülasyon altındadır</em>. Ama MPN'lerde bu regülasyon bozulur.</p>
        </div>
    `,
    9: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> <em class="key-term">JAK2 V617F mutasyonu</em> MPN patogenezinde devrim yaratan bir keşiftir. 2005 yılında tanımlanmıştır.</p>
            <p>Bu mutasyon <strong>JAK2 geninin 14. ekzonunda</strong> meydana gelir. 617. pozisyondaki valin amino asidi, fenilalanin ile yer değiştirir.</p>
            <p>Bu değişiklik neden önemli? Çünkü JAK2'nin <em>JH2 pseudokinase domain'i</em>ndeki otoinhibisyonu bozar. Sonuç: <strong>Sitokin bağımsız, konstitütif JAK-STAT aktivasyonu</strong>.</p>
            <p>Prevalansa bakarsak: Polisitemia Vera'da <span class="statistic">%95-98</span>, Esansiyel Trombositemi'de <span class="statistic">%50-60</span>, Primer Myelofibrozis'te <span class="statistic">%50-60</span> oranında görülür.</p>
            <p>Homozigot mutasyon heterozigota göre <em class="clinical-finding">daha agresif bir fenotip</em> ile ilişkilidir.</p>
        </div>
    `,
    12: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> MPN'lerde farklı moleküler anomaliler olsa da, sonuçta <em class="key-term">hepsi aynı yola çıkar</em>: JAK-STAT aktivasyonu.</p>
            <p><strong>JAK2 V617F mutasyonu</strong> direkt olarak kinaz aktivitesini artırır. <strong>CALR mutasyonları</strong> ise MPL reseptörü aracılığıyla dolaylı yoldan JAK-STAT'ı aktive eder.</p>
            <p><strong>MPL mutasyonları</strong> reseptör düzeyinde aktivasyon sağlar. Yani farklı mekanizmalar ama <em>ortak bir final yolak</em>.</p>
            <p>Triple negatif hastalarda, yani JAK2, CALR ve MPL mutasyonu olmayanlarda da <em>başka driver mutasyonlar</em> aranmalıdır.</p>
        </div>
    `,
    15: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> <em class="key-term">Philadelphia kromozomu</em> hematoloji tarihinde çok özel bir yere sahiptir.</p>
            <p><strong>9. kromozomun q34 bölgesi</strong> ile <strong>22. kromozomun q11 bölgesi</strong> arasında resiprokal translokasyon olur - yani t(9;22).</p>
            <p>Sonuç olarak <em>BCR-ABL1 füzyon geni</em> oluşur. Ph' dediğimiz kısalmış 22. kromozom ortaya çıkar.</p>
            <p>En sık görülen form <strong>p210</strong> proteinidir ve KML vakalarının <span class="statistic">%95'inde</span> bulunur. <strong>p190</strong> formu ise ALL'de daha sık görülür ve daha agresif bir KML tablosu verir.</p>
            <p>BCR-ABL1 <em>konstitütif aktif bir tirozin kinaz</em>dır ve bu da kontrolsüz hücre proliferasyonuna yol açar.</p>
        </div>
    `,
    19: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> <em class="key-term">Polisitemia Vera</em>, BCR-ABL negatif MPN'lerin en sık görülenidir.</p>
            <p>İnsidans yılda 100,000 kişide <span class="statistic">0.5 ile 2 arası</span>. Median tanı yaşı <span class="statistic">60-65</span> civarında ve erkeklerde hafif daha sık görülür.</p>
            <p>Hastalığın tanımlayıcı özelliği <strong>artmış eritrosit kitlesi</strong>, yani eritrositozdur. Ancak sadece eritrosit değil - genellikle lökositoz ve trombositoz da eşlik eder, buna <em>panmyeloz</em> diyoruz.</p>
            <p>Vakaların <span class="statistic">%95-98'inde JAK2 V617F mutasyonu</span> pozitiftir. JAK2 negatif hastalarda mutlaka <em>JAK2 ekzon 12 mutasyonları</em> araştırılmalıdır.</p>
        </div>
    `,
    22: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> Polisitemia Vera tanısı için <strong>WHO 2016 kriterlerini</strong> kullanıyoruz.</p>
            <p>Üç majör kriter var: Birincisi, <em>hemoglobin düzeyi</em> - erkeklerde 16.5 g/dL'nin, kadınlarda 16 g/dL'nin üzerinde olmalı. Ya da hematokrit erkeklerde %49, kadınlarda %48'in üzerinde olmalı.</p>
            <p>İkinci majör kriter <em>kemik iliği biyopsisi</em>: Hipersellülarite, panmyeloz ve pleomorfik olgun megakaryositler görülmeli.</p>
            <p>Üçüncü ve en spesifik kriter: <strong>JAK2 V617F veya JAK2 ekzon 12 mutasyonu</strong> pozitif olmalı.</p>
            <p>Bir de minör krite  var: <em>Serum eritropoetin düzeyi düşük</em> olmalı.</p>
            <p>Tanı için ya <strong>üç majör kriter</strong>, ya da <strong>iki majör artı bir minör kriter</strong> gerekir.</p>
        </div>
    `,
    30: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> Primer Myelofibrozis'in en karakteristik bulgusu <em class="key-term">periferik yaymada gözyaşı hücreleri</em>dir.</p>
            <p><strong>Dakryositler</strong>, yani teardrop hücreler, fibrotik kemik iliğinden sıkışarak çıkarken şekillerini kaybederler. Gözyaşı damlası gibi görünürler.</p>
            <p>Ayrıca <em class="clinical-finding">lökoerithroblastik tablo</em> görürüz: Yani hem nükleuslu eritrositler, hem de immatur granülositler periferik kanda dolaşır.</p>
            <p>Anizositoz ve poikilositoz - yani farklı boyut ve şekillerde hücreler - çok belirgindir. Dev trombositler ve megakaryosit fragmanları da görülebilir.</p>
            <p>Bu bulgular bize kemik iliğinin <em>fonksiyonunu kaybettiğini</em> ve ekstrameduller hematopoezin devreye girdiğini gösterir.</p>
        </div>
    `,
    32: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> Şimdi dört major MPN'i karşılaştıralım.</p>
            <p><strong>Moleküler düzeyde:</strong> PV'de JAK2 %95 pozitif, ET ve PMF'de %50 civarında. KML'de ise BCR-ABL %100 pozitif.</p>
            <p><strong>Hemoglobin:</strong> PV'de çok yüksek, ET'de normal veya hafif yüksek, PMF ve KML'de normal veya düşük.</p>
            <p><strong>Splenomegali:</strong> PMF'de en belirgin - massive splenomegali. KML'de orta derecede. PV'de hafif, ET'de minimal.</p>
            <p><strong>Prognoz açısından:</strong> ET en iyi prognoza sahip. PV de iyi prognozlu. KML tyrosine kinase inhibitörleri ile artık iyi prognozlu. PMF ise en kötü prognoza sahip.</p>
            <p>Her hastalığın kendine özgü klinik ve laboratuvar profili var, bu da ayırıcı tanıda bize yol gösteriyor.</p>
        </div>
    `,
    36: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> MPN'lerin en korkulan komplikasyonlarından biri <em class="key-term">Akut Myeloid Lösemiye transformasyon</em>dur.</p>
            <p>Blast fazı dediğimiz durum kemik iliğinde veya periferik kanda <strong>%20 veya daha fazla blast</strong> görülmesidir.</p>
            <p>Transformasyon riski hastalığa göre değişir: PV'de <span class="statistic">%2-5</span>, ET'de <span class="statistic">%1-3</span>, PMF'de ise <span class="statistic">%8-20</span> civarındadır. Genellikle 10-15 yıl sonra görülür.</p>
            <p>Risk faktörleri: İleri yaş, <em>sitotoksik ajan kullanımı</em> özellikle hidroksüüre ve alkilleyici ajanlar, ve yüksek blast oranı.</p>
            <p>Transformasyon geliştiğinde genellikle <em class="clinical-finding">ek mutasyonlar</em> ortaya çıkar: TP53, ASXL1, SRSF2, IDH1/2, RUNX1 gibi.</p>
            <p>Maalesef prognoz <strong>çok kötüdür</strong> - median sağkalım 6 ayın altındadır ve kemoterapi yanıtı düşüktür.</p>
        </div>
    `,
    38: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> <em class="key-term">JAK inhibitörleri</em> MPN tedavisinde çığır açan bir gelişme olmuştur.</p>
            <p><strong>Ruxolitinib</strong>, yani Jakafi, bir JAK1 ve JAK2 inhibitörüdür ve 2011'de FDA onayı almıştır.</p>
            <p>Endikasyonları: <em>Orta ve yüksek riskli Primer Myelofibrozis</em> ve <em>hidroksüüreye dirençli Polisitemia Vera</em>.</p>
            <p>Etkinliği: Hastaların <span class="statistic">%30-40'ında splenomegali küçülmesi</span> sağlar, semptom kontrolü ve yaşam kalitesinde belirgin iyileşme görülür.</p>
            <p>Ancak önemli nokta: Ruxolitinib <em>hastalığı modifiye etmez</em>, sağkalım faydası tartışmalıdır. Yan etkileri: Anemi, trombositopeni ve enfeksiyon riskinde artış.</p>
            <p>Yeni JAK inhibitörleri geliştiriliyor: <strong>Fedratinib, pacritinib, momelotinib</strong>. Bunlar anemisi olan hastalarda avantaj sağlayabilir.</p>
        </div>
    `,
    40: `
        <div class="presentation-text">
            <p><span class="speaker-icon">🎤</span> Şimdi başta sunduğumuz olguya geri dönelim.</p>
            <p>57 yaşında erkek hasta. Hemoglobin 18.5, hematokrit %55, splenomegali mevcut. Eritropoetin düşük, JAK2 V617F pozitif.</p>
            <p><strong>Tanı: Polisitemia Vera</strong></p>
            <p>Tedavi planı: <em>Flebotomi</em> ile hematokriti %45'in altında tutuyoruz. <em>Düşük doz aspirin</em> 81-100 mg/gün başladık. Hastanın yaşı 60'ın üzerinde ve semptomatik olduğu için <em>Hidroksüüre</em> tedavisi de başladık.</p>
            <p>Kardiyovasküler risk faktörlerini de kontrol altına aldık.</p>
            <p><strong>Özetlersek:</strong> MPN'ler klonal kök hücre hastalıklarıdır. JAK-STAT yolağı aktivasyonu ortak patofizyolojik mekanizmadır. Tromboz en önemli morbidite ve mortalite nedenidir.</p>
            <p>Risk-adapted tedavi esastır. Transformasyon riski uzun dönem takipte önemlidir. Ve hedefe yönelik tedaviler - TKI'lar ve JAK inhibitörleri - prognozu önemli ölçüde değiştirmiştir.</p>
            <p>Sunumumun sonuna geldik. Dinlediğiniz için teşekkür ederim. Sorularınızı almaya hazırım.</p>
        </div>
    `
};

// Function to add presentation texts to slides
function addPresentationTexts() {
    Object.entries(presentationTexts).forEach(([sectionNum, text]) => {
        const section = document.querySelector(`[data-section="${sectionNum}"]`);
        if (section) {
            const content = section.querySelector('.content');
            if (content && !content.querySelector('.presentation-text')) {
                content.insertAdjacentHTML('beforeend', text);
            }
        }
    });
}

// Call when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addPresentationTexts);
} else {
    addPresentationTexts();
}
