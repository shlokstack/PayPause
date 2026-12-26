# PayPause: a quick pause before you pay

PayPause checks a suspicious message, screenshot, UPI ID or payment QR code for common scam warning signs, explains why, and tells you what to do next. It works in English, Hindi and Gujarati.

It is a prototype. It uses fixed rules, **not AI**, and it can miss scams or flag genuine messages.

## Try it

1. Run it as shown below, or open your deployed copy.
2. Pick an example, or paste a message.
3. Read the verdict, the reasons and the next steps.
4. Try the screenshot, UPI ID and QR checks, and change the language.

## FAQs

**Is my data sent anywhere?**
The checks run in your browser and PayPause has no server of its own. The page loads fonts from Google Fonts and its text and QR readers from jsDelivr, so those services see ordinary web requests.

**Does "No indicators" mean a message is safe?**
No. It only means none of the rules matched. Verify with your bank or the company using a number you already trust.

**Can it confirm who owns a UPI ID?**
No. It checks the format and suspicious words only. Check the name your payment app shows before paying.

**Does it use AI?**
Not yet. The rules are fixed and every result comes with its reasons.

**How accurate is it?**
Accuracy has not been measured on real-world data. The tests use made-up messages.

**Which languages work?**
English, Hindi and Gujarati. Screenshot reading is more reliable on clear, sharp images. The Listen button needs a matching voice on your device.

**I have already paid. What should I do?**
Call 1930 at once, report at https://cybercrime.gov.in and tell your bank. Keep the transaction ID, amount, time and screenshots.

**Is it an official government or bank service?**
No. It is a student-built prototype.

## Run it yourself

```
python -m http.server 8765 --directory docs
node tests/rules.test.js
```

Built with HTML, CSS and JavaScript, [Tesseract.js](https://github.com/naptha/tesseract.js) for reading screenshots and [jsQR](https://github.com/cozmo/jsQR) for QR codes.
