# 12 – IC Cuts (Phân tích thành tố trực tiếp)

## TL;DR

- **Immediate constituents (ICs):** Hai thành phần trực tiếp tạo nên một cấu trúc từ tại mỗi bước phân tích.
- **IC division:** Chia từ thành hai thành phần có nghĩa rồi tiếp tục chia cho đến khi còn các morphemes.
- **Ba nguyên tắc:** Tách biến tố trước, ưu tiên thành phần đứng độc lập và đảm bảo quan hệ nghĩa.

## 1. Immediate Constituents – Thành tố trực tiếp

Quan sát từ *meetings* (những cuộc họp).

Từ này gồm ba morphemes: *meet*, *-ing* và *-s*, nhưng chúng không kết hợp đồng thời.

```mermaid
flowchart TD
    A["meetings"] --> B["meeting"]
    A --> C["-s"]
    B --> D["meet"]
    B --> E["-ing"]
```

*Meet* kết hợp với *-ing* để tạo danh từ *meeting*. Sau đó, *meeting* kết hợp với *-s* để tạo dạng số nhiều.

**Câu hỏi:** Khi phân tích *unhappiness*, nên tách *un-* hay *-ness* trước?

### 1.1. Definition – Định nghĩa

**Immediate constituents (ICs)** là hai thành phần trực tiếp tạo nên một cấu trúc tại một cấp độ phân tích.

**IC division** chia từ thành hai thành phần rồi tiếp tục chia từng phần cho đến khi không thể tách nhỏ hơn về mặt hình thái.

Ví dụ: *meetings*.

| Level | IC Division |
| --- | --- |
| 1 | meeting + -s |
| 2 | meet + -ing |
| Final morphemes | meet, -ing, -s |

Ta gọi các morphemes nhỏ nhất thu được ở cuối quá trình là **ultimate constituents (UCs)**.

### 1.2. Morpheme Division vs. IC Division

Biết một từ chứa những morphemes nào vẫn chưa đủ; ta cần xác định thứ tự kết hợp của chúng.

Ví dụ: *teachers*.

```mermaid
flowchart TD
    A["teachers (N)"] --> B["teacher (N)"]
    A --> C["-s"]
    B --> D["teach (V)"]
    B --> E["-er"]
```

| Method | Kết quả |
| --- | --- |
| Morpheme Division | teach + -er + -s |
| IC Division | (teach + -er) + -s |

Morpheme division liệt kê các hình vị; IC division chỉ rõ cả hình vị lẫn quan hệ cấu tạo giữa chúng.

### Luyện tập 1

quiz-deck

`S12-P1-01 | single_choice | Mục đích chính của IC Division là gì? | Đếm số âm tiết | Xác định các thành phần và quan hệ cấu tạo của từ | Xác định trọng âm | Đếm số chữ cái | 2 | IC Division phân tích cấu trúc phân cấp của từ.
S12-P1-02 | single_choice | Hai immediate constituents ở cấp độ đầu tiên của workers là gì? | work và -ers | -er và -s | work và -s | worker và -s | 4 | Worker được hình thành trước khi thêm biến tố số nhiều -s.
S12-P1-03 | single_choice | Một sinh viên chia friendliness thành friend, -ly và -ness rồi cho rằng đã hoàn thành IC Division. Cần bổ sung gì? | Thứ tự kết hợp friendly + -ness rồi friend + -ly | Phiên âm IPA | Số lượng âm tiết | Vị trí trọng âm | 1 | IC Division cần thể hiện quan hệ cấu tạo theo từng cấp độ.`

## 2. How to Cut the Constituents of a Word?

Áp dụng ba nguyên tắc sau để phân tích đúng.

### 2.1. Rule 1 – Tách Inflectional Suffix trước

Nếu từ kết thúc bằng inflectional suffix, lần cắt đầu tiên tách hậu tố đó khỏi phần còn lại.

Ví dụ: *malformations*.

```mermaid
flowchart TD
    A["malformations"] --> B["malformation"]
    A --> C["-s"]
    B --> D["mal-"]
    B --> E["formation"]
    E --> F["form"]
    E --> G["-ation"]
```

Ta tách *-s* trước vì đây là inflectional suffix biểu thị số nhiều.

| Word | First IC Cut |
| --- | --- |
| preconceived | preconceive + -ed |
| malformations | malformation + -s |
| developments | development + -s |

**Lý do:** Derivation tạo từ mới trước, rồi inflection bổ sung thông tin ngữ pháp sau.

### 2.2. Rule 2 – Ưu tiên Free Form

Nếu có thể, ít nhất một trong hai immediate constituents nên là dạng đứng độc lập.

| Word | First IC Cut |
| --- | --- |
| enlargement | enlarge + -ment |
| independent | in- + dependent |
| insupportable | in- + supportable |

Ví dụ: *enlargement*.

```mermaid
flowchart TD
    A["enlargement (N)"] --> B["enlarge (V)"]
    A --> C["-ment"]
    B --> D["en-"]
    B --> E["large (Adj)"]
```

*Enlarge* đứng độc lập được và là base trực tiếp nhận hậu tố *-ment*.

Đây là nguyên tắc ưu tiên, không phải điều kiện bắt buộc: nhiều từ chứa bound bases không thể đứng độc lập.

### 2.3. Rule 3 – Đảm bảo quan hệ về nghĩa

Hai thành phần tách ra phải có nghĩa liên quan đến nghĩa tổng thể của từ.

Ví dụ: *restrain* (kiềm chế).

| IC Cut | Kết quả |
| --- | --- |
| rest + rain | Sai: nghỉ ngơi + mưa không tạo nghĩa kiềm chế |
| re- + strain | Phù hợp hơn theo cách phân tích của môn học |

Đừng chia từ chỉ vì thấy chuỗi chữ cái giống các từ độc lập.

### 2.4. Thứ tự cấu tạo và ý nghĩa

Xét từ *unlockable*.

```mermaid
flowchart TD
    A["unlockable"] --> B["un-"]
    A --> C["lockable"]
    C --> D["lock"]
    C --> E["-able"]
```

Cách 1: *un-* + *lockable* → Không thể khóa được.

```mermaid
flowchart TD
    A["unlockable"] --> B["unlock"]
    A --> C["-able"]
    B --> D["un-"]
    B --> E["lock"]
```

Cách 2: *unlock* + *-able* → Có thể mở khóa được.

Cùng ba morphemes nhưng thứ tự kết hợp khác nhau tạo ra hai nghĩa khác nhau. Vì vậy, hãy xét ngữ cảnh khi thực hiện IC division.

### 2.5. Phân tích các từ thực tế

| Word | First IC Cut | Morphemes | Count |
| --- | --- | --- | --- |
| itemized | itemize + -ed | item, -ize, -ed | 3 |
| preprofessional | pre- + professional | pre-, pro-, fess, -ion, -al | 5 |
| newspaperdom | newspaper + -dom | news, paper, -dom | 3 |
| counterdeclaration | counter- + declaration | counter-, de-, clar, -ation | 4 |
| malconstruction | mal- + construction | mal-, con-, struct, -ion | 4 |
| contradictory | contradict + -ory | contra-, dict, -ory | 3 |
| disenthrone | dis- + enthrone | dis-, en-, throne | 3 |
| midafternoon | mid- + afternoon | mid-, after, noon | 3 |
| Icelandic | Iceland + -ic | Ice, land, -ic | 3 |
| supernatural | super- + natural | super-, nature, -al | 3 |

Bảng giữ nguyên cách tách hình vị của môn học. Với các từ gốc Latin như *professional* hay *declaration*, tiếng Anh hiện đại có thể phân tích khác.

### Luyện tập 2

quiz-deck

`S12-P2-01 | single_choice | Lần cắt đầu tiên của từ itemized nên là gì? | item + -ized | item + -ize | itemize + -ed | itemiz + -d | 3 | Hậu tố biến tố -ed được tách trước.
S12-P2-02 | single_choice | Nếu unlockable mang nghĩa có thể mở khóa được thì lần cắt đầu tiên là gì? | unlock + -able | un- + lockable | un- + lock | lock + -able | 1 | Unlock là động từ nhận hậu tố -able để biểu thị khả năng mở khóa.
S12-P2-03 | single_choice | Một sinh viên chia enlargement thành en- và largement. Nên sửa thế nào? | large + -ment | en- + large | enlarg + -ement | enlarge + -ment | 4 | Enlarge là free form nhận trực tiếp hậu tố -ment.`

## Quay lại câu hỏi ban đầu

Ta tách *unhappiness* thành *unhappy* + *-ness* trước, rồi tách *unhappy* thành *un-* + *happy*.

```mermaid
flowchart TD
    A["unhappiness (N)"] --> B["unhappy (Adj)"]
    A --> C["-ness"]
    B --> D["un-"]
    B --> E["happy (Adj)"]
```

**Dấu hiệu tự kiểm tra:** Đọc sơ đồ từ dưới lên. Nếu mỗi bước kết hợp đều tạo ra nghĩa và từ loại hợp lý, cách phân tích có cơ sở.

## Mental Model – Quy trình IC Division

```mermaid
flowchart TD
    A["Word"] --> B{"Có inflectional suffix?"}
    B -->|"Yes"| C["Tách inflectional suffix"]
    B -->|"No"| D["Tìm hai thành phần có nghĩa"]
    C --> D
    D --> E["Kiểm tra free form và nghĩa"]
    E --> F{"Còn chia được không?"}
    F -->|"Yes"| D
    F -->|"No"| G["Ultimate Constituents"]
```

| Rule | Question | Example |
| --- | --- | --- |
| Inflection first | Có biến tố ngoài cùng không? | worker + -s |
| Free form | Có thành phần đứng độc lập không? | enlarge + -ment |
| Meaning | Nghĩa các thành phần có phù hợp không? | unlock + -able |
| Recursive division | Còn chia nhỏ được không? | un- + happy |

**Lưu ý:** Tài liệu gốc gọi các hình vị cuối cùng là immediate constituents. Bài học phân biệt rõ: ICs là thành tố trực tiếp tại mỗi cấp độ, còn UCs là các thành tố nhỏ nhất ở bước cuối. Các ví dụ bổ sung minh họa thứ tự cấu tạo và sự mơ hồ về nghĩa.

## Ôn tập tổng hợp

quiz-deck

`S12-R01 | single_choice | Lần cắt đầu tiên của nationalizations là gì? | nationalization + -s | nation + -alizations | national + -izations | nationalize + -s | 1 | Biến tố số nhiều -s được tách trước.
S12-R02 | single_choice | Base trực tiếp của -ness trong carelessness là gì? | care | -less | careless | carelessness | 3 | Careless được hình thành trước khi thêm -ness.
S12-R03 | single_choice | Từ disrespectful gồm bao nhiêu ultimate constituents? | 2 | 3 | 4 | 5 | 2 | Ba hình vị là dis-, respect và -ful.
S12-R04 | single_choice | Lần cắt đầu tiên phù hợp của newspaperdom là gì? | news + paperdom | newspaperd + -om | new + spaperdom | newspaper + -dom | 4 | Newspaper là free form nhận hậu tố -dom.
S12-R05 | single_choice | Lần cắt đầu tiên của disenthrone là gì? | dis- + enthrone | disen- + throne | dis- + en- | enthrone + -dis | 1 | Dis- kết hợp với động từ enthrone để tạo disenthrone.
S12-R06 | single_choice | Thứ tự cấu tạo phù hợp của industrialized là gì? | industry rồi -ed rồi -al rồi -ize | industry rồi -ize rồi -ed rồi -al | industry rồi -al rồi -ize rồi -ed | industry rồi -ed rồi -ize rồi -al | 3 | Các hậu tố phái sinh được thêm trước biến tố -ed.
S12-R07 | single_choice | Một sinh viên tách payments thành pay và -ments ở lần cắt đầu tiên. Cần sửa thế nào? | pay + -s | payment + -s | -ment + -s | pay + -ment | 2 | Biến tố số nhiều -s cần được tách trước.
S12-R08 | single_choice | Một sinh viên cho rằng mọi immediate constituent phải là free morpheme. Sai ở đâu? | Mọi IC đều là âm vị | IC không có nghĩa | IC chỉ tồn tại trong danh từ | IC có thể là bound form | 4 | Free form là nguyên tắc ưu tiên chứ không phải điều kiện bắt buộc.
S12-R09 | single_choice | Một sinh viên tách unhappy thành unh- và appy. Nguyên tắc nào bị vi phạm rõ nhất? | Các thành phần phải có nghĩa liên quan đến nghĩa tổng thể | Phải xác định trọng âm trước | Phải chia theo số âm tiết | Phải đếm nguyên âm trước | 1 | Unh- và appy không phải các thành phần hình thái phù hợp.
S12-R10 | single_choice | Hai từ có cùng tập hợp morphemes có nhất thiết chỉ có một cách phân tích IC không? | Có vì mỗi morpheme chỉ có một vị trí | Có nếu từ chứa prefix | Không vì thứ tự kết hợp có thể tạo ra những nghĩa khác nhau | Không vì mọi cách chia đều đúng | 3 | Những cấu trúc phân cấp khác nhau có thể tạo ra sự mơ hồ về nghĩa.`

**Sau bài này tôi**

- **Hiểu gì:** Immediate constituents, ultimate constituents và ba nguyên tắc IC division.
- **Làm được gì:** Phân tích từ theo từng cấp độ, vẽ cây hình thái và xác định thứ tự kết hợp phụ tố.
- **Áp dụng ở đâu:** Bài tập IC Cuts, Word Formation và ôn thi English Morphology.
