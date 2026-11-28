# لوحة المفاتيح العربية العائمة | Arabic Floating Keyboard

لوحة مفاتيح عربية عائمة وخفيفة الوزن، مطوّرة باستخدام JavaScript، لتسهيل الكتابة باللغة العربية داخل نماذج الويب.

## ✨ الميزات الرئيسية
- **بدون مكتبات خارجية (Vanilla JS & CSS):** لا تحتاج إلى أي إطار عمل (Framework) أو مكتبات خارجية.
- **عرض ذكي حسب سياق الاستخدام:** تظهر لوحة المفاتيح تلقائياً عند النقر على حقل إدخال مستهدف أو التركيز عليه، وتختفي عند الانتقال إلى حقل آخر غير مستهدف أو النقر خارجها.
- **تصميم متجاوب (Responsive):** يدعم الكتابة من اليمين إلى اليسار (RTL)، ومنظم في صفوف لتسهيل الاستخدام.
- **مفاتيح أساسية:** يتضمن مفتاح المسافة، ومفتاح الحذف، وزر إغلاق لوحة المفاتيح.

<p align="center">
  <img src="arabic-keyboard.png" 
       alt="معاينة لوحة المفاتيح العربية"
       width="500">
</p>

## 🚀 طريقة الاستخدام
### 1. تضمين الملفات
أضف ملفي CSS وJavaScript إلى صفحة HTML الخاصة بك:
```html
<link rel="stylesheet" href="clavier-arabe.css">
<script src="clavier-arabe.js"></script>
```

### 2. تحديد حقول الإدخال
أضف الخاصية `data-arabic-keyboard="true"` إلى حقول الإدخال التي تريد تفعيل لوحة المفاتيح العربية فيها:
```html
<input type="text" data-arabic-keyboard="true">
```

### 3. تهيئة لوحة المفاتيح
قم بإنشاء نسخة من لوحة المفاتيح باستخدام:
```javascript
new ClavierArabe();
```

---------------

Clavier arabe flottant léger en JS pour formulaires web
Un widget de **clavier arabe flottant** développé en **JavaScript**, conçu pour faciliter la saisie en arabe dans les formulaires web.

### Fonctionnalités principales
* **100 % Vanilla JS & CSS** : aucun framework ni bibliothèque externe requis.
* **Affichage contextuel intelligent** : s'ouvre automatiquement au clic ou au focus sur un champ ciblé (`data-arabic-keyboard="true"`), et se masque dès que vous sélectionnez un autre champ non concerné ou cliquez à l'extérieur.
* **Mise en page RTL responsive** : organisée en lignes avec touche espace, suppression et bouton de fermeture.

### Utilisation rapide
1. Incluez `clavier-arabe.css` et `clavier-arabe.js` dans votre page HTML.
2. Ajoutez l'attribut `data-arabic-keyboard="true"` aux champs destinés à la saisie arabe.
3. Instanciez le clavier avec `new ClavierArabe();`.
