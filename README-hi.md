<div align="center">

# dsh-read-inbox

**DeepSeek Harness के लिए WeRead, flomo और RSS/OPML का एकीकृत लोकल रीडिंग इनबॉक्स प्लगइन: बिना कुकी स्क्रैपिंग के क्रॉस-सोर्स SHA-256 डी-डुप्लीकेशन, टैग समानार्थी समेकन और दैनिक Top-5 अपठित सूची एक्सपोर्ट।**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (Cordis पंक्ति ID `perrylink-read-inbox`) लोकल WeRead Markdown, flomo और RSS/OPML फ़ाइलों को ऑफ़लाइन पार्स करता है, क्रॉस-सोर्स SHA-256 फ़िंगरप्रिंट से डुप्लिकेट हटाता है और दैनिक Top-5 डाइजेस्ट व स्वच्छ Markdown एक्सपोर्ट प्रदान करता है।

## त्वरित शुरुआत

1. अपने DSH वर्कस्पेस में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. पुष्टि करें कि प्रोफ़ाइल में `perrylink-read-inbox` माउंट है:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. इंस्टॉल के बाद पहला प्रॉम्प्ट आज़माएँ:

> मेरे एक्सपोर्ट किए गए WeRead Markdown और flomo नोट्स को रीडिंग इनबॉक्स में सिंक करें, `#Fiscal` को `#Finance` में मिलाएँ और आज पढ़ने योग्य Top-5 अपठित अंश चुनें।

अनइंस्टॉल करने के लिए `dsh plugin --profile <name> remove dsh-read-inbox` चलाएँ।

## मुख्य क्षमताएँ

- **कम-जोखिम त्रि-स्रोत इनजेशन**: बिना कुकी संग्रहण के WeRead MD, flomo और RSS/OPML का लोकल विश्लेषण।
- **क्रॉस-सोर्स SHA-256 डी-डुप्लीकेशन**: विराम चिह्न और रिक्त स्थान सामान्यीकृत कर डुप्लिकेट अंश मर्ज करता है।
- **टैग सामान्यीकरण**: `read_tag_normalize` से केस और बहुभाषी समानार्थी टैग एक साथ व्यवस्थित।
- **दैनिक Top-5 चयन**: सूचना घनत्व के आधार पर प्राथमिकता और स्वच्छ Markdown एक्सपोर्ट।

## कमांड, टूल्स और UI

यह प्लगइन बिना अलग Web UI के 5 मुख्य टूल पंजीकृत करता है:

| टूल नाम | जोखिम | उद्देश्य |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (लोकल लेखन) | WeRead MD / flomo / RSS / OPML इम्पोर्ट व SHA-256 डी-डुप्लीकेशन |
| `read_search_notes` | R0 (केवल पठन) | कीवर्ड, स्रोत, टैग या स्थिति के अनुसार लोकल खोज |
| `read_list_unprocessed` | R1 (वैकल्पिक स्थिति लेखन) | दैनिक/साप्ताहिक Top-K अपठित अंश प्राप्त करता है |
| `read_tag_normalize` | R1 (लोकल लेखन) | समानार्थी मानचित्र से टैग नाम व केस एकरूप करता है |
| `read_export_markdown` | R1 (लोकल लेखन) | स्रोत व टैग के साथ स्वच्छ Markdown सारांश एक्सपोर्ट करता है |

## कॉन्फ़िगरेशन

किसी अतिरिक्त कॉन्फ़िगरेशन कुंजी की आवश्यकता नहीं है। `cordis.patch.yml` इसे स्वचालित रूप से माउंट करता है:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## सुरक्षा सीमाएँ और संगतता

- **दोहरी गोपनीयता सीमा**: निष्पादन अलगाव `Plugin Local-Only` (शून्य कुकी संग्रहण); एंड-टू-एंड सीमा `Egress: Unknown (Host-Managed)`।
- **इंटरऑप**: बाहरी नोट्स वॉल्ट को सीधे नहीं बदलता; `dsh-pkm`, `dsh-memento` और `dsh-ebook-desk` के साथ संगत।
- **संगतता**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; शून्य नेटिव निर्भरता।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) लाइसेंस के तहत जारी।
