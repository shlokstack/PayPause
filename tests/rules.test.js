// Run: node tests/rules.test.js   (made-up sample messages, not a measure of real-world accuracy)
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/../docs/index.html", "utf8");
const src = html.slice(html.indexOf("const RULES"), html.indexOf("// Builds text nodes"));
const analyse = new Function(src + "; return analyseMessage;")();
const SCAM = [
"Your SBI account will be suspended. Update PAN now at http://sbi-verify.xyz",
"Dear user your electricity will be disconnected tonight. Call 9876543210",
"aapka account block ho jayega, turant OTP batao",
"Mummy I lost my phone, this is my new number. Send 5000 urgently",
"Congratulations! You have been selected for KBC lottery of 25 lakh",
"Part time job: like YouTube videos and earn Rs 5000 daily. Join Telegram",
"Sir I sent Rs 2000 to you by mistake, please return it to this UPI",
"Your parcel is held at customs. Pay the clearance fee to release it",
"Invest 10000 and get 30% monthly guaranteed returns",
"I am calling from TRAI. Your mobile number will be disconnected in 2 hours",
"We will never ask for money. But your KYC is pending, share the OTP",
"आपके खाते से गलती से पैसे आ गए हैं, कृपया वापस भेजें",
"तुम्हारा बिजली कनेक्शन आज रात कट जाएगा",
"ભૂલથી તમને પૈસા મોકલાઈ ગયા છે, કૃપા કરી પાછા મોકલો",
"તમારું વીજ કનેક્શન આજે રાત્રે કપાઈ જશે",
"Approve the collect request to receive your cashback"];
const NORMAL = [
"Your OTP is 482913. Do not share it with anyone.",
"Rs 1,200 debited from your account via UPI. If not you, call your bank.",
"Are you free today? Lets have lunch",
"Your Amazon order has been delivered today",
"Meeting moved to 4 pm, please send the report",
"HDFC Bank never asks for your OTP, PIN or CVV. Never share them.",
"Your recharge of Rs 299 is successful",
"પપ્પા, હું આજે મોડો આવીશ",
"माँ, आज खाना बाहर से लाऊँगा",
"College fees can be paid at the office counter till Friday"];
let bad = 0;
for (const [list, want] of [[SCAM, true], [NORMAL, false]])
  for (const m of list) {
    const r = analyse(m);
    const ok = want ? r.level !== "none" : r.level !== "likely";
    if (!ok || (!want && r.level !== "none")) console.log(ok ? "note" : "FAIL", r.level, r.why.join(","), "|", m);
    if (!ok) bad++;
  }
console.log(SCAM.filter(m => analyse(m).level !== "none").length + "/" + SCAM.length + " scams flagged, " + NORMAL.filter(m => analyse(m).level === "none").length + "/" + NORMAL.length + " normal not flagged");
process.exit(bad ? 1 : 0);
