# **08 – Introduction to Morphology (Nhập môn hình thái học)**

## **TL;DR**

- **Morpheme:** Đơn vị nhỏ nhất mang nghĩa hoặc chức năng ngữ pháp.
- **Free & Bound Morphemes:** Hình vị có thể đứng độc lập hoặc phải kết hợp với hình vị khác.
- **Base & Affix:** Phân tích thành phần mang nghĩa chính và các phụ tố để hiểu cách cấu tạo từ.

## **1. Morphemes – Hình vị**

Hãy quan sát ba từ: *play*, *played* và *preview*.

WordThành phầnÝ nghĩaplayplayChơiplayedplay + edĐã chơipreviewpre + viewXem trước

Trong *played*, phần *play* mang nghĩa hành động, còn *-ed* biểu thị thời quá khứ.

**Câu hỏi:** Từ *friendliness* chứa bao nhiêu đơn vị mang nghĩa? Làm thế nào để xác định?

### **1.1. Definition – Định nghĩa**

**Morphology** (hình thái học) nghiên cứu cấu trúc bên trong của từ và cách hình thành từ.

**Morpheme** (hình vị) là đơn vị nhỏ nhất mang nghĩa hoặc chức năng ngữ pháp.

Một Morpheme đáp ứng ba tiêu chí:

- Có nghĩa hoặc chức năng ngữ pháp.
- Không thể chia nhỏ hơn thành các đơn vị có nghĩa tương ứng.
- Có thể xuất hiện trong những môi trường khác nhau với nghĩa tương đối ổn định.

Ví dụ: *re-* mang nghĩa «lại» trong *rewrite*, *rebuild* và *reconsider*.

```mermaid
flowchart TD
  A["re-: again"] --> B["rewrite"]
  A --> C["rebuild"]
  A --> D["reconsider"]
```

Dù kết hợp với các từ khác nhau, *re-* vẫn giữ nghĩa tương đối ổn định.

### **1.2. Morpheme vs. Syllable vs. Phoneme**

Không nên xác định số Morphemes dựa trên số âm tiết hoặc số âm vị.

ConceptĐơn vị phân tíchExamplePhonemeÂm vị phân biệt nghĩa/k/, /æ/, /t/SyllableÂm tiếtcatMorphemeĐơn vị mang nghĩacat, -s

Ví dụ, *cats* /kæts/ có:

- 4 Phonemes: /k/, /æ/, /t/, /s/.
- 1 Syllable: /kæts/.
- 2 Morphemes: *cat* + *-s*.

### **1.3. Free and Bound Morphemes**

Morphemes được chia thành hai nhóm dựa trên khả năng đứng độc lập.

```mermaid
flowchart TD
  A["Morphemes"] --> B["Free morphemes"]
  A --> C["Bound morphemes"]
  B --> B1["play, view, friend"]
  C --> C1["pre-, re-, -ed, -ness"]
```

TypeĐặc điểmVí dụFree morphemeCó thể đứng độc lập với nghĩaplay, view, friendBound morphemePhải kết hợp với thành phần khácpre-, -ed, -ness

Phân tích các ví dụ:

WordFree morphemeBound morphemepreviewviewpre-playedplay-edconsent∅con-, -sent

Trong cách phân tích hình thái có nguồn gốc Latin của *consent*, cả *con-* và *-sent* đều là Bound Morphemes. Thành phần *-sent* ở đây không phải từ *sent* mang nghĩa «đã gửi».

Ký hiệu dấu gạch ngang cho biết vị trí kết hợp:

- *pre-* đứng trước thành phần khác.
- *-ed* đứng sau thành phần khác.

### **Luyện tập 1**

quiz-deck

`S08-P1-01 | single_choice | Đặc điểm nào giúp xác định -ed trong played là một morpheme? | Nó có hai chữ cái | Nó biểu thị chức năng ngữ pháp quá khứ | Nó luôn tạo một âm tiết | Nó có thể đứng độc lập | 2 | Morpheme có thể mang chức năng ngữ pháp thay vì nghĩa từ vựng.
S08-P1-02 | single_choice | Từ unhappy gồm những loại morpheme nào? | Hai free morphemes | Hai bound morphemes | Một morpheme duy nhất | Một bound morpheme và một free morpheme | 4 | Un- không đứng độc lập còn happy có thể đứng độc lập.
S08-P1-03 | single_choice | Một sinh viên cho rằng dogs chỉ có một morpheme vì có một âm tiết. Cần sửa thế nào? | Dogs có hai morphemes là dog và -s | Dogs có bốn morphemes | Dogs không có morpheme | Mỗi âm vị là một morpheme | 1 | Số morphemes được xác định theo nghĩa và chức năng ngữ pháp.`

## **2. Bases and Affixes – Cơ sở từ và phụ tố**

Biết số lượng Morphemes chưa đủ. Ta còn cần hiểu vai trò của từng thành phần trong quá trình hình thành từ.

### **2.1. Base – Cơ sở từ**

Quan sát:

WordBaseThành phần bổ sungreactactre-activeact-ivefertilizefertile-ize

**Base** là thành phần mà phụ tố được gắn vào để hình thành từ. Nó thường mang nghĩa chính của cấu trúc đang phân tích.

Một Base có thể là Free Morpheme hoặc Bound Morpheme.

#### **Ba cách nhận diện Base**

Dấu hiệuExampleKết hợp trực tiếp với Prefix hoặc Suffixreact, active, fertilizeLà biến thể của một hình vị có dạng tự dodepth – deep, wolves – wolfCó nguồn gốc từ một ngôn ngữ khácbiometrics, microcosm, phraseology

Trong *wolves*, phần *wolv-* là biến thể của *wolf*. Những biến thể hình thức của cùng một Morpheme được gọi là **Allomorphs**.

### **2.2. Affix – Phụ tố**

**Affix** là Bound Morpheme được gắn vào Base để bổ sung nghĩa hoặc chức năng ngữ pháp.

```mermaid
flowchart TD
  A["Affixes"] --> B["Prefix"]
  A --> C["Infix"]
  A --> D["Suffix"]
  B --> B1["Before base"]
  C --> C1["Inside base"]
  D --> D1["After base"]
```

TypeVị tríVí dụPrefixTrước Basere-considerInfixBên trong BaseKhông phổ biến trong tiếng AnhSuffixSau Basenoise + -y → noisy

#### **Prefix – Tiền tố**

Tiếng Anh có khoảng 75 Prefixes theo cách thống kê của khóa học. Chúng thường bổ sung ý nghĩa tương tự giới từ hoặc trạng từ.

PrefixMeaningExampleim-Vào trong, hướng vàoimportre-Lại, trở lạireconsiderpre-Trướcpreviewun-Không, phủ địnhunhappy

#### **Infix – Trung tố**

Infix được chèn vào bên trong một từ hoặc Base.

Tiếng Anh nhìn chung không có hệ thống Infix thông thường và có tính sản sinh như Prefix và Suffix.

#### **Suffix – Hậu tố**

Suffix đứng sau Base, có thể bổ sung nghĩa hoặc chức năng ngữ pháp.

WordBaseSuffixshrinkageshrink-agefailurefail-urenoisynoise-yrealizereal-izenailsnail-sdreameddream-ed

### **2.3. Multiple Affixes – Nhiều phụ tố**

Một từ có thể chứa nhiều Affixes. Suffixes có thể kết hợp liên tiếp, đôi khi đến ba hoặc bốn hậu tố.

Xét từ *friendliness*:

```mermaid
flowchart TD
  A["friendliness"] --> B["friendly"]
  A --> C["-ness"]
  B --> B1["friend"]
  B --> B2["-ly"]
```

Quá trình hình thành:

StepFormationMeaning1friendNgười bạn2friend + -lyThân thiện3friendly + -nessSự thân thiện

Lưu ý: *y* chuyển thành *i* khi thêm *-ness* trong trường hợp này.

Base của *-ly* là *friend*, nhưng Base của *-ness* là *friendly*. Như vậy, Base không nhất thiết chỉ gồm một Morpheme.

Tương tự, *unreliable* chứa nhiều phụ tố:

```mermaid
flowchart TD
  A["unreliable"] --> B["un-"]
  A --> C["reliable"]
  C --> C1["rely"]
  C --> C2["-able"]
```

Tài liệu liệt kê *un-* và *re-* là hai Prefixes trong *unreliable*. Tuy nhiên, khi phân tích cấu tạo từ tiếng Anh hiện đại, nên xem *rely* là Base và không tự động tách *re-* nếu không chứng minh được nghĩa của thành phần còn lại.

### **Luyện tập 2**

quiz-deck

`S08-P2-01 | single_choice | Thành phần nào là prefix trong reconsider? | consider | -er | re- | -der | 3 | Re- đứng trước base consider và mang nghĩa lại.
S08-P2-02 | single_choice | Base trực tiếp của hậu tố -ness trong kindness là gì? | kind | kin | -ness | kindness | 1 | Hậu tố -ness được gắn vào kind để tạo kindness.
S08-P2-03 | single_choice | Một sinh viên cho rằng base của -ness trong friendliness là friend. Cần sửa thế nào? | Base là -ly | Base trực tiếp là friendly | Base là -ness | Friendliness không có base | 2 | Friend kết hợp với -ly trước rồi friendly kết hợp với -ness.`

## **Quay lại câu hỏi ban đầu**

*Friendliness* chứa ba Morphemes: *friend*, *-ly* và *-ness*. Trong đó, *friend* là Free Morpheme; hai thành phần còn lại là Bound Morphemes.

**Dấu hiệu tự kiểm tra:** Khi tách một từ, hãy kiểm tra nghĩa, khả năng đứng độc lập và thứ tự kết hợp của từng thành phần.

Không phải mọi chuỗi chữ giống Prefix hoặc Suffix đều thực sự là Affix. Ví dụ, không thể tách *uncle* thành *un-* và *cle* theo nghĩa phủ định.

## **Tổng hợp kiến thức**

ConceptCâu hỏi nhận diệnExampleMorphemeĐơn vị nhỏ nhất mang nghĩa là gì?play, -edFree morphemeCó thể đứng độc lập không?friendBound morphemeCó phải kết hợp với thành phần khác không?-nessBasePhụ tố được gắn vào đâu?friendlyAffixThành phần nào bổ sung nghĩa hoặc chức năng?-nessPrefixCó đứng trước Base không?re-InfixCó nằm bên trong Base không?Hiếm trong tiếng AnhSuffixCó đứng sau Base không?-edAllomorphCó phải biến thể của cùng một hình vị không?wolf – wolv-

## **Ôn tập tổng hợp**

quiz-deck

`S08-R01 | single_choice | Từ replayed chứa bao nhiêu morphemes? | 1 | 2 | 4 | 3 | Replay ed gồm ba hình vị re-, play và -ed.
S08-R02 | single_choice | Trong hopeless, thành phần nào là free morpheme? | -less | hope | hop | -es | 2 | Hope có thể đứng độc lập với nghĩa.
S08-R03 | single_choice | Phân tích nào đúng với từ unfair? | Prefix un- và base fair | Base un và suffix -fair | Hai free morphemes | Infix -fa- và base unir | 1 | Un- là tiền tố phủ định đứng trước fair.
S08-R04 | single_choice | Base trực tiếp của -ly trong carefully là gì? | care | -ful | careful | carefully | 3 | Care kết hợp với -ful trước rồi careful kết hợp với -ly.
S08-R05 | single_choice | Quan hệ giữa wolf và wolv- trong wolves là gì? | Hai suffixes | Hai prefixes | Hai từ không liên quan | Hai allomorphs của cùng một morpheme | 4 | Wolf và wolv- là các biến thể hình thức của cùng một hình vị.
S08-R06 | single_choice | Từ dreamed chứa thành phần nào biểu thị chức năng ngữ pháp quá khứ? | -ed | dream | drea | -med | 1 | Hậu tố -ed biểu thị thời quá khứ trong trường hợp này.
S08-R07 | single_choice | Một sinh viên cho rằng -ness là free morpheme vì nó mang nghĩa. Sai ở đâu? | -ness không có chức năng | -ness là nguyên âm | Có nghĩa không đồng nghĩa với khả năng đứng độc lập | Mọi suffix đều là free morpheme | 3 | Free morpheme phải có khả năng đứng độc lập.
S08-R08 | single_choice | Một sinh viên tách uncle thành un- và cle vì nhận thấy tiền tố un-. Cần sửa thế nào? | Un- luôn mang nghĩa phủ định | Không tách vì các thành phần không tạo ra nghĩa tương ứng của uncle | Uncle có ba morphemes | Cle là suffix | 2 | Phân tích hình vị phải dựa trên nghĩa và chức năng chứ không chỉ chữ viết.
S08-R09 | single_choice | Một sinh viên cho rằng mọi base đều là free morpheme. Nhận định nào đúng? | Base luôn là prefix | Base luôn là suffix | Base không mang nghĩa | Base có thể là free hoặc bound morpheme | 4 | Base không bắt buộc phải đứng độc lập.
S08-R10 | single_choice | Có thể xác định số morphemes của mọi từ chỉ bằng cách đếm âm tiết không? | Không vì morpheme và syllable là hai đơn vị phân tích khác nhau | Có vì mỗi âm tiết mang một nghĩa | Có nếu từ có suffix | Có nếu từ chứa nguyên âm | 1 | Một âm tiết có thể chứa nhiều morphemes và một morpheme có thể chứa nhiều âm tiết.`

**Sau bài này tôi**

- **Hiểu gì:** Morpheme, Free Morpheme, Bound Morpheme, Base, Affix và Allomorph.
- **Làm được gì:** Đếm hình vị, xác định phụ tố và phân tích thứ tự cấu tạo từ.
- **Áp dụng ở đâu:** Phân tích hình thái học, học từ vựng và ôn thi English Morphology.