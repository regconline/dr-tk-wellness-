export const blogCategories = [
  "General Health",
  "Men's Health",
  "Women's Health",
  "Chronic Conditions",
  "Sexual Health",
  "Preventative Healthcare",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO
  readMinutes: number;
  keywords: string[];
  body: string; // trusted HTML authored by the practice
};

export const posts: Post[] = [
  {
    slug: "know-your-blood-pressure-numbers",
    title: "Know your numbers: what your blood pressure reading means",
    excerpt:
      "High blood pressure usually has no symptoms. Here is how to read your numbers, when to get checked and what you can do about them.",
    category: "Chronic Conditions",
    date: "2026-11-18",
    readMinutes: 5,
    keywords: ["blood pressure", "hypertension", "Pretoria GP", "chronic care"],
    body: `
<p>High blood pressure (hypertension) is one of the most common conditions we see in South Africa, and one of the easiest to miss. Most people feel completely well until it has already started to affect the heart, kidneys, eyes or brain. That is why it is often called a "silent" condition.</p>
<h2>Reading the two numbers</h2>
<p>A blood pressure reading has two numbers, for example <strong>120/80 mmHg</strong>:</p>
<ul>
<li><strong>Systolic (top number)</strong> — the pressure in your arteries when your heart beats.</li>
<li><strong>Diastolic (bottom number)</strong> — the pressure when your heart rests between beats.</li>
</ul>
<p>As a general guide, a reading consistently at or above <strong>140/90</strong> on separate occasions suggests hypertension. A single high reading is not a diagnosis — stress, rushing to the appointment or caffeine can push it up. Your doctor will usually repeat the measurement before deciding anything.</p>
<h2>Who should be checked?</h2>
<p>Every adult should have their blood pressure measured at least once a year. You may need checks more often if you:</p>
<ul>
<li>have a family history of high blood pressure, stroke or heart disease</li>
<li>live with diabetes or kidney disease</li>
<li>are overweight, smoke or drink alcohol regularly</li>
<li>are pregnant</li>
</ul>
<h2>What helps</h2>
<p>Lifestyle changes make a real difference: reducing salt (including stock cubes and processed meats), staying active, limiting alcohol, stopping smoking and keeping a healthy weight. Many people also need medication. If you have been prescribed treatment, take it every day — even when you feel fine — and do not stop without speaking to your doctor.</p>
<h2>When to seek urgent care</h2>
<p>Go to the nearest emergency unit if a high reading comes with a severe headache, chest pain, shortness of breath, confusion, or weakness on one side of the body.</p>
<p>A quick blood pressure check is part of most consultations at Wellness Hub. If you have not had yours measured in the past year, it is worth asking at your next visit.</p>`,
  },
  {
    slug: "prostate-health-when-to-get-checked",
    title: "Prostate health: symptoms to watch and when to get checked",
    excerpt:
      "Waking at night to urinate or a weaker stream is common as men get older. Here is what it can mean and how prostate screening works.",
    category: "Men's Health",
    date: "2026-11-04",
    readMinutes: 4,
    keywords: ["prostate", "BPH", "PSA test", "men's health Pretoria"],
    body: `
<p>The prostate is a small gland below the bladder. As men get older it often grows larger — a condition called <strong>benign prostatic hyperplasia (BPH)</strong>. BPH is not cancer, but it can make passing urine uncomfortable and disrupt sleep.</p>
<h2>Common symptoms</h2>
<ul>
<li>Waking up more than once a night to urinate</li>
<li>A weak or interrupted stream</li>
<li>Difficulty starting to urinate</li>
<li>Feeling that the bladder has not emptied fully</li>
<li>A sudden, urgent need to go</li>
</ul>
<p>These symptoms can also be caused by infection, diabetes or other conditions, so they are worth having assessed rather than ignored.</p>
<h2>What about prostate cancer?</h2>
<p>Early prostate cancer often causes no symptoms at all. A blood test called <strong>PSA (prostate-specific antigen)</strong> can help identify men who need further tests. PSA is not perfect — it can be raised by an enlarged prostate or infection — so results are always interpreted together with your history and examination.</p>
<p>Men are generally advised to discuss screening with their doctor from around age 50, or from age 40–45 if there is a family history of prostate cancer or if they are of African descent, as risk is higher in these groups.</p>
<h2>What to expect at your visit</h2>
<p>The doctor will ask about your symptoms, check a urine sample, and discuss whether a PSA test is right for you. If anything needs further investigation, you will be referred to a urologist with a clear referral letter.</p>
<p>Talking about urinary symptoms can feel awkward. It is a routine conversation for us, and the earlier it happens, the more options you have.</p>`,
  },
  {
    slug: "pap-smear-what-to-expect",
    title: "Your Pap smear: why it matters and what to expect",
    excerpt:
      "A Pap smear takes a few minutes and can pick up cell changes long before they become serious. Here is what happens during the test.",
    category: "Women's Health",
    date: "2026-10-21",
    readMinutes: 4,
    keywords: ["Pap smear", "cervical screening", "women's health", "Pretoria"],
    body: `
<p>Cervical cancer is one of the most common cancers affecting women in South Africa — and one of the most preventable. A Pap smear looks for early changes in the cells of the cervix, often years before cancer could develop, when treatment is simple and effective.</p>
<h2>Who should have one?</h2>
<p>Women who are or have been sexually active should have regular cervical screening. In South Africa, screening is generally recommended from age 30 at regular intervals, and earlier and more often for women living with HIV. Your doctor will advise on the right interval for you.</p>
<h2>What happens during the test</h2>
<ol>
<li>You will be asked to undress from the waist down in private and lie on the examination couch, covered with a sheet.</li>
<li>A speculum is gently inserted to see the cervix.</li>
<li>A small brush collects cells from the cervix. This takes a few seconds.</li>
</ol>
<p>Most women feel mild discomfort or pressure, not pain. You can ask the doctor to stop at any point, and you are welcome to bring someone with you.</p>
<h2>Tips for an accurate result</h2>
<ul>
<li>Book for a day when you are not having your period, if possible.</li>
<li>Avoid vaginal creams, douching and intercourse for 48 hours before the test.</li>
</ul>
<h2>Understanding your results</h2>
<p>Most results are normal. An abnormal result does <em>not</em> mean you have cancer — it usually means some cells need to be watched or treated. If follow-up is needed, we will explain the next step and refer you where appropriate.</p>`,
  },
  {
    slug: "sti-symptoms-and-testing",
    title: "STIs: common signs, testing and why treatment matters",
    excerpt:
      "Burning, discharge or sores are common STI signs — but many infections have no symptoms. Confidential testing is quick and treatment is effective.",
    category: "Sexual Health",
    date: "2026-10-07",
    readMinutes: 5,
    keywords: ["STI", "sexually transmitted infection", "male urethritis", "confidential testing"],
    body: `
<p>Sexually transmitted infections (STIs) are common and very treatable. The challenge is that many people delay getting checked because of embarrassment — or because they have no symptoms at all.</p>
<h2>Signs that should be checked</h2>
<ul>
<li>Burning or pain when passing urine</li>
<li>Unusual discharge from the penis or vagina</li>
<li>Sores, blisters or warts in the genital area</li>
<li>Pain in the lower abdomen or during sex</li>
<li>Itching around the genitals</li>
</ul>
<p>In men, burning and a discharge from the urethra (often called "the drop") is a common presentation known as <strong>male urethritis syndrome</strong>. In women, infections are more often silent.</p>
<h2>Why treatment matters</h2>
<p>Untreated STIs can lead to infertility, chronic pelvic pain, and a higher risk of acquiring or passing on HIV. Completing the full course of treatment — and making sure your partner is treated too — prevents reinfection.</p>
<h2>What to expect</h2>
<p>Your consultation is confidential. The doctor will ask a few questions about your symptoms and sexual health, examine you if needed, and may take a urine or swab sample. HIV counselling and testing is usually offered at the same visit.</p>
<h2>Reducing your risk</h2>
<ul>
<li>Use condoms consistently and correctly.</li>
<li>Get tested with a new partner.</li>
<li>Ask about PrEP if you may be at ongoing risk of HIV.</li>
</ul>
<p>Do not use leftover or borrowed antibiotics. They may not treat the infection and can make future infections harder to treat.</p>`,
  },
  {
    slug: "when-to-see-a-doctor-for-flu-and-diarrhoea",
    title: "Flu, colds and runny tummies: when to see a doctor",
    excerpt:
      "Most colds and tummy bugs get better on their own. These warning signs mean it is time to be seen.",
    category: "General Health",
    date: "2026-09-23",
    readMinutes: 4,
    keywords: ["flu", "cold", "diarrhoea", "dehydration", "walk-in GP"],
    body: `
<p>Colds, flu and diarrhoeal illnesses are among the most common reasons people visit a GP. Many improve within a few days with rest and fluids — but some need medical attention, especially in young children, older adults and people with chronic conditions.</p>
<h2>Colds and flu</h2>
<p>Rest, fluids and paracetamol for fever or aches help most people recover. Antibiotics do not treat viral infections such as colds and flu.</p>
<p><strong>See a doctor if you have:</strong></p>
<ul>
<li>difficulty breathing or chest pain</li>
<li>a fever lasting more than three days</li>
<li>symptoms that improve and then suddenly get worse</li>
<li>a cough lasting more than two weeks (this should be checked for TB)</li>
</ul>
<h2>Diarrhoea and vomiting</h2>
<p>The biggest risk is <strong>dehydration</strong>. Sip oral rehydration solution often. You can make one at home with 1 litre of clean water, 8 level teaspoons of sugar and half a level teaspoon of salt.</p>
<p><strong>Seek care if you notice:</strong></p>
<ul>
<li>blood in the stool</li>
<li>very little urine, dizziness or a dry mouth</li>
<li>vomiting that stops you keeping fluids down</li>
<li>diarrhoea lasting more than two days</li>
<li>a baby or small child who is drowsy, has sunken eyes or no wet nappies</li>
</ul>
<p>When fluids by mouth are not enough, the doctor may recommend intravenous fluids after an assessment.</p>
<h2>Need a sick note?</h2>
<p>Medical certificates are issued after a consultation. Walk in, or book ahead to reduce your waiting time.</p>`,
  },
  {
    slug: "annual-health-check-what-to-include",
    title: "Your annual health check: five screenings worth doing",
    excerpt:
      "Feeling well is a good reason to get checked, not a reason to skip it. These simple screenings catch common problems early.",
    category: "Preventative Healthcare",
    date: "2026-09-09",
    readMinutes: 4,
    keywords: ["health screening", "check-up", "preventative care", "HIV test", "diabetes test"],
    body: `
<p>Many of the conditions we treat most often — high blood pressure, diabetes, HIV and some cancers — can be present for years without symptoms. A yearly check-up is the simplest way to find them early, when they are easiest to manage.</p>
<h2>1. Blood pressure</h2>
<p>Quick and painless. Uncontrolled blood pressure is a leading cause of stroke and kidney disease.</p>
<h2>2. Blood sugar</h2>
<p>A finger-prick test can flag diabetes or pre-diabetes, especially if you are overweight, have a family history or are over 45.</p>
<h2>3. HIV test</h2>
<p>Knowing your status lets you start treatment early if needed, or take steps to stay negative. Testing is confidential and comes with counselling.</p>
<h2>4. Weight and waist measurement</h2>
<p>Waist size is a useful marker of risk for heart disease and diabetes, sometimes more than weight alone.</p>
<h2>5. Age- and sex-specific screening</h2>
<ul>
<li><strong>Women:</strong> Pap smear for cervical screening, and breast awareness.</li>
<li><strong>Men:</strong> discussion of prostate screening from around 40–50, depending on risk.</li>
</ul>
<h2>Making the most of your visit</h2>
<ul>
<li>Bring a list of any medication you take, including over-the-counter and traditional remedies.</li>
<li>Know your family history if you can.</li>
<li>Write down questions beforehand so nothing is forgotten.</li>
</ul>
<p>You can book a check-up at either of our practices or walk in. Ask the team which tests are appropriate for you.</p>`,
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
