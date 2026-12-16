# Tina Language Pack Standard 🍑
## استاندارد بستهٔ زبان تینا — «هلو بپر تو گلو»

ثبت‌شده با دستور تورج، ۱۶ دسامبر ۲۰۲۶: این روش برای **تمام برنامه‌ها و طرح‌های آیندهٔ تینا** است، نه فقط این برنامه. مردم نباید برای زبان خودشان التماس کنند یا در تنظیمات گم شوند؛ زبان باید ساده و آماده باشد: **هلو بپر تو گلو** 🍑

Recorded by Touraj's decision, 16 December 2026: this method applies to **all future Tina apps and plans**, not only this app. People should not beg for their language or get lost in settings; language must be simple and ready — **«هلو بپر تو گلو»** ("peach, jump into my throat": effortless, ready to enjoy).

## قانون / The rule

هر برنامهٔ آیندهٔ تینا که متنِ رو به کاربر دارد، از روز اول این‌ها را دارد:

Every future Tina app with user-facing text ships with these from day one:

1. **بستهٔ زبان جدا از هسته** — متن‌ها در فایل بستهٔ زبان‌اند (JSON)، نه پخش‌شده در کد. هسته یکی است؛ زبان‌ها بسته‌اند.
   **Language packs separate from the core** — strings live in pack files (JSON), not scattered in code. One core; languages are packs.
2. **دانلود داخل برنامه** — لینک و دکمهٔ دانلود هر بستهٔ آماده و **قالب خالی** داخل خود برنامه هست؛ کاربر بدون GitHub و بدون حساب کاربری می‌گیرد.
   **In-app download** — links/buttons for every ready pack and a **blank template** live inside the app; no GitHub or account needed.
3. **ویرایش و وارد کردن** — کاربر بسته را با هر ویرایشگر متنی ترجمه یا اصلاح می‌کند و فایل را داخل برنامه وارد می‌کند؛ کل برنامه همان لحظه به زبان او می‌شود.
   **Edit and import** — users translate or fix a pack in any text editor and import the file in the app; the whole app switches to their language immediately.
4. **خروجی گرفتن و اشتراک** — بستهٔ ویرایش‌شده از داخل برنامه دانلود می‌شود تا نگه داشته یا با دیگران و در مخزن به اشتراک گذاشته شود.
   **Export and share** — the edited pack downloads from the app to keep, share with others, or contribute to the repository.
5. **بررسی خودکار (Validation)** — برنامه قبل از اعمال، بسته را روی دستگاه کاربر بررسی می‌کند: کلید گمشده یا خالی هرگز صفحهٔ خالی نمی‌سازد و به زبان مرجع (انگلیسی) برمی‌گردد؛ چیزی بدون اجازه آپلود نمی‌شود.
   **Validation** — before applying, the app checks the pack on the user's device: missing or blank keys never produce a blank screen and fall back to the reference language (English); nothing uploads without permission.
6. **کل برنامه عوض می‌شود** — نه فقط برچسب‌ها: داستان، راهنما، چک‌لیست، آزمون و جهت صفحه (**RTL/LTR**) با هم عوض می‌شوند و وضعیت کاربر (تیک‌ها، پاسخ‌ها) حفظ می‌شود.
   **The whole app switches** — not just labels: story, guide, checklist, quiz, and page direction (**RTL/LTR**) change together, and user state (ticks, answers) is preserved.
7. **تقاضامحور** — زبان تازه وقتی خواسته شد ساخته می‌شود: «زبان تو چیست؟ بگو، بسته‌اش را برایت آماده می‌کنیم.» ایراد ترجمه در نسخهٔ بعدی بسته درست می‌شود.
   **Demand-driven** — a new language is built when requested: "Tell us your language — we will prepare it for you." Translation problems are fixed in the next pack version.
8. **ایمنی بازبینی نفر دوم** — جمله‌های ایمنی (رازها، هشدار خصوصی/عمومی، پرداخت، سلامت) تا وقتی نفر دوم بازبینی‌شان نکرده در آن زبان انگلیسی می‌مانند (`safetyReviewed: false`). این قانون را برنامه اجرا می‌کند، فقط نوشته نیست.
   **Safety strings need second-person review** — safety strings (secrets, public/private warnings, payment, health) stay in English in that language until a second person reviews them (`safetyReviewed: false`). The app enforces this; it is not just written down.
9. **سادگی هلو** — مسیر کاربر حداکثر سه قدم است: دانلود ← ترجمه ← وارد کردن. اگر بیشتر شد، طراحی غلط است، نه کاربر.
   **Peach simplicity** — the user path is at most three steps: download → translate → import. If it takes more, the design is wrong, not the user.

## دامنه / Scope

- این استاندارد برای برنامه‌ها و طرح‌های **آینده** است؛ برنامه‌های قبلی تینا الان یکجا بازسازی نمی‌شوند و هر کدام هنگام نوبت خودش به این استاندارد می‌رسد.
- This standard governs **future** apps and plans; existing Tina apps are not retrofitted all at once — each adopts it when its turn comes.
- نمونهٔ زندهٔ این استاندارد همین برنامه است: «قبل از اشتباه گیت‌هاب» با بسته‌های فارسی و انگلیسی، قالب خالی، دانلود/وارد کردن/خروجی و بررسی خودکار.
- The living example of this standard is this app: "Before the GitHub Mistake" with Persian and English packs, blank template, download/import/export, and validation.

Novelty: UNKNOWN
Patentability: UNKNOWN
Reality is the final judge.
