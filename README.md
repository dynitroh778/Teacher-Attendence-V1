# ශ්‍රී ඥානෝදය දහම් පාසල — ගුරු පැමිණීමේ හා නිවාඩු කළමනාකරණ පද්ධතිය

GitHub Pages මත නොමිලේ host කළ හැකි multi-page **HTML / CSS / JavaScript** වෙබ් අඩවිය.

## ගොනු ව්‍යුහය (Project Structure)
- `index.html` — පිවිසුම් පිටුව (Login Page)
- `dashboard.html` — ප්‍රධාන පුවරුව (KPIs + Charts)
- `teachers.html` — ගුරු දත්ත ඇතුළත් කිරීම, QR Code සෑදීම, Download (PNG) & Print
- `scanner.html` — පරිගණක/දුරකථන කැමරා QR ස්කෑනරය + Manual ID fallback
- `reports.html` — වාර්ෂික වැඩ කාලය, වේලාසනින්ම පැමිණි අය, නිවාඩු අඩුම අය, CSV & Print
- `leave.html` — අදියර 3 නිවාඩු අනුමැතිය (අංශ ප්‍රධාන නිර්දේශය → උප ප්‍රධාන අනුමැතිය → ප්‍රධානාචාර්ය අනුමැතිය)
- `settings.html` — JSON Backup / Import / Demo Reset
- `css/style.css`, `js/data.js`, `js/auth.js`, `js/layout.js`, `assets/emblem.jpg`

## Demo Login Accounts (Password: `1234`)
| භූමිකාව (Role) | Username | Password |
| :--- | :--- | :--- |
| ප්‍රධානාචාර්ය (Principal) | `principal` | `1234` |
| උප ප්‍රධාන (Vice Principal) | `vp` | `1234` |
| අංශ ප්‍රධාන (Section Head) | `sectionhead` | `1234` |
| ගුරුවරිය (Teacher) | `teacher` | `1234` |

## GitHub Pages හි Deploy කරන ආකාරය
1. GitHub හි අලුත් Repository එකක් සාදන්න (උදා: `sri-gnanodaya-attendance`).
2. මෙම folder එකේ ඇති සියලුම ගොනු Repository එකට Upload / Push කරන්න.
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)`** තෝරා **Save** කරන්න.
4. විනාඩි 1–2කින් ලැබෙන HTTPS URL එක හරහා දුරකථන කැමරාවෙන් සහ පරිගණක වෙබ් කැමරාවෙන් QR ස්කෑන් කළ හැක.

## පසුව Cloud Database එකකට මාරු කිරීම
දත්ත කළමනාකරණය සම්පූර්ණයෙන්ම `js/data.js` ගොනුවේ ඇත. අවශ්‍ය විටෙක එම functions **Firebase Firestore** හෝ **Supabase** වෙත මාරු කිරීමෙන් සියලු උපාංග අතර දත්ත live sync කරගත හැක.
