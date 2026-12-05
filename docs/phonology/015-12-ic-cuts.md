# **12 – IC Cuts (Phân tích thành tố trực tiếp)**

## **TL;DR**

- **Immediate Constituents (ICs):** Hai thành phần trực tiếp tạo nên một cấu trúc từ tại mỗi bước phân tích.
- **IC Division:** Chia từ thành hai thành phần có nghĩa, tiếp tục chia cho đến khi còn các Morphemes.
- **Ba nguyên tắc:** Tách biến tố trước, ưu tiên thành phần đứng độc lập và đảm bảo quan hệ về nghĩa.

## **1. Immediate Constituents – Thành tố trực tiếp**

Quan sát từ *meetings* (những cuộc họp).

Từ này gồm ba Morphemes: *meet*, *-ing* và *-s*. Tuy nhiên, chúng không được kết hợp đồng thời.

```mermaid
flowchart TD
    A["meetings"] --> B["meeting"]
    A --> C["-s"]
    B --> D["meet"]
    B --> E["-ing"]
```

*Meet* kết hợp với *-ing* để tạo danh từ *meeting*. Sau đó, *meeting* kết hợp với *-s* để tạo dạng số nhiều.

**Câu hỏi:** Khi phân tích *unhappiness*, nên tách *un-* hay *-ness* trước?

### **1.1. Definition – Định nghĩa**

**Immediate Constituents (ICs)** là các thành phần trực tiếp tạo nên một cấu trúc tại một cấp độ phân tích.

**IC Division** là phương pháp chia một từ thành hai thành phần, sau đó tiếp tục chia từng thành phần cho đến khi không thể chia nhỏ hơn về mặt hình thái.

Ví dụ: *meetings*.

LevelIC Division1meeting + -s2meet + -ingFinal morphemesmeet, -ing, -s

Các Morphemes nhỏ nhất thu được ở cuối quá trình được gọi là **Ultimate Constituents (UCs)**.

### **1.2. Morpheme Division vs. IC Division**

Biết một từ chứa những Morphemes nào chưa đủ. Cần xác định chúng kết hợp theo thứ tự nào.

Ví dụ: *teachers*.

```mermaid
flowchart TD
    A["teachers (N)"] --> B["teacher (N)"]
    A --> C["-s"]
    B --> D["teach (V)"]
    B --> E["-er"]
```

MethodKết quảMorpheme Divisionteach + -er + -sIC Division(teach + -er) + -s

Morpheme Division xác định các hình vị. IC Division xác định cả hình vị và quan hệ cấu tạo giữa chúng.

### **Luyện tập 1**

quiz-deck

`S12-P1-01 | single_choice | Mục đích chính của IC Division là gì? | Đếm số âm tiết | Xác định các thành phần và quan hệ cấu tạo của từ | Xác định trọng âm | Đếm số chữ cái | 2 | IC Division phân tích cấu trúc phân cấp của từ.
S12-P1-02 | single_choice | Hai immediate constituents ở cấp độ đầu tiên của workers là gì? | work và -ers | -er và -s | work và -s | worker và -s | 4 | Worker được hình thành trước khi thêm biến tố số nhiều -s.
S12-P1-03 | single_choice | Một sinh viên chia friendliness thành friend, -ly và -ness rồi cho rằng đã hoàn thành IC Division. Cần bổ sung gì? | Thứ tự kết hợp friendly + -ness rồi friend + -ly | Phiên âm IPA | Số lượng âm tiết | Vị trí trọng âm | 1 | IC Division cần thể hiện quan hệ cấu tạo theo từng cấp độ.`

## **2. How to Cut the Constituents of a Word?**

Để phân tích đúng, áp dụng ba nguyên tắc sau.

### **2.1. Rule 1 – Tách Inflectional Suffix trước**

Nếu từ kết thúc bằng hậu tố biến tố, lần cắt đầu tiên nên tách hậu tố đó khỏi phần còn lại.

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

*-s* được tách trước vì đây là Inflectional Suffix biểu thị số nhiều.

WordFirst IC Cutpreconceivedpreconceive + -edmalformationsmalformation + -sdevelopmentsdevelopment + -s

**Lý do:** Derivation thường tạo từ vựng trước, sau đó Inflection bổ sung thông tin ngữ pháp.

### **2.2. Rule 2 – Ưu tiên Free Form**

Nếu có thể, ít nhất một trong hai Immediate Constituents nên là một dạng có thể đứng độc lập.

WordFirst IC Cutenlargementenlarge + -mentindependentin- + dependentinsupportablein- + supportable

Ví dụ: *enlargement*.

```mermaid
flowchart TD
    A["enlargement (N)"] --> B["enlarge (V)"]
    A --> C["-ment"]
    B --> D["en-"]
    B --> E["large (Adj)"]
```

*Enlarge* là một từ có thể đứng độc lập và là Base trực tiếp nhận hậu tố *-ment*.

Đây là nguyên tắc ưu tiên, không phải điều kiện bắt buộc. Một số từ chứa Bound Bases không thể đứng độc lập.

### **2.3. Rule 3 – Đảm bảo quan hệ về nghĩa**

Các thành phần được tách phải có nghĩa liên quan đến nghĩa tổng thể của từ.

Ví dụ: *restrain* (kiềm chế).

IC CutKết quảrest + rainSai: nghỉ ngơi + mưa không tạo nghĩa kiềm chếre- + strainPhù hợp hơn theo cách phân tích của môn học

Không nên chia từ chỉ vì nhận ra những chuỗi chữ giống các từ độc lập.

### **2.4. Thứ tự cấu tạo và ý nghĩa**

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

Cùng ba Morphemes nhưng thứ tự kết hợp khác nhau tạo ra hai nghĩa khác nhau. Vì vậy, cần xét ngữ cảnh khi thực hiện IC Division.

### **2.5. Phân tích các từ thực tế**

WordFirst IC CutMorphemesCountitemizeditemize + -editem, -ize, -ed3preprofessionalpre- + professionalpre-, pro-, fess, -ion, -al5newspaperdomnewspaper + -domnews, paper, -dom3counterdeclarationcounter- + declarationcounter-, de-, clar, -ation4malconstructionmal- + constructionmal-, con-, struct, -ion4contradictorycontradict + -orycontra-, dict, -ory3disenthronedis- + enthronedis-, en-, throne3midafternoonmid- + afternoonmid-, after, noon3IcelandicIceland + -icIce, land, -ic3supernaturalsuper- + naturalsuper-, nature, -al3

Bảng giữ cách phân tách hình vị của môn học. Một số từ có nguồn gốc Latin như *professional* và *declaration* có thể được phân tích khác nếu chỉ xét tiếng Anh hiện đại.

### **Luyện tập 2**

quiz-deck

`S12-P2-01 | single_choice | Lần cắt đầu tiên của từ itemized nên là gì? | item + -ized | item + -ize | itemize + -ed | itemiz + -d | 3 | Hậu tố biến tố -ed được tách trước.
S12-P2-02 | single_choice | Nếu unlockable mang nghĩa có thể mở khóa được thì lần cắt đầu tiên là gì? | unlock + -able | un- + lockable | un- + lock | lock + -able | 1 | Unlock là động từ nhận hậu tố -able để biểu thị khả năng mở khóa.
S12-P2-03 | single_choice | Một sinh viên chia enlargement thành en- và largement. Nên sửa thế nào? | large + -ment | en- + large | enlarg + -ement | enlarge + -ment | 4 | Enlarge là free form nhận trực tiếp hậu tố -ment.`

## **Quay lại câu hỏi ban đầu**

*Unhappiness* nên được tách thành *unhappy* + *-ness* trước, sau đó tách *unhappy* thành *un-* + *happy*.

```mermaid
flowchart TD
    A["unhappiness (N)"] --> B["unhappy (Adj)"]
    A --> C["-ness"]
    B --> D["un-"]
    B --> E["happy (Adj)"]
```

**Dấu hiệu tự kiểm tra:** Đọc sơ đồ từ dưới lên. Nếu từng bước kết hợp tạo ra nghĩa và từ loại phù hợp, cách phân tích có cơ sở.

## **Mental Model – Quy trình IC Division**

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

RuleQuestionExampleInflection firstCó biến tố ngoài cùng không?worker + -sFree formCó thành phần đứng độc lập không?enlarge + -mentMeaningNghĩa các thành phần có phù hợp không?unlock + -ableRecursive divisionCòn chia nhỏ được không?un- + happy

**Lưu ý:** Tài liệu gọi các hình vị cuối cùng là Immediate Constituents. Bài học phân biệt rõ ICs là thành tố trực tiếp tại mỗi cấp độ, còn UCs là các thành tố nhỏ nhất cuối quá trình. Các ví dụ bổ sung nhằm minh họa thứ tự cấu tạo và sự mơ hồ về nghĩa.

## **Ôn tập tổng hợp**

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

- **Hiểu gì:** Immediate Constituents, Ultimate Constituents và ba nguyên tắc IC Division.
- **Làm được gì:** Phân tích từ theo từng cấp độ, vẽ cây hình thái và xác định thứ tự kết hợp phụ tố.
- **Áp dụng ở đâu:** Bài tập IC Cuts, Word Formation và ôn thi English Morphology.