# 13 – English Words and Their Classification

## TL;DR

- **Word:** Đơn vị ngôn ngữ đứng độc lập, gồm một hoặc nhiều morphemes.
- **Word Classification:** Gồm bốn nhóm: Simple, Complex, Compound và Compound-complex.
- **Dấu hiệu nhận biết:** Xác định số lượng hình vị, loại hình vị và cách chúng kết hợp.

## 1. What is a Word? – Từ là gì?

Quan sát bốn từ tiếng Anh:

| Word | Structure | Meaning |
| --- | --- | --- |
| book | book | Quyển sách |
| eraser | erase + -er | Cục tẩy |
| greenhouse | green + house | Nhà kính |
| folklorist | folk + lore + -ist | Nhà nghiên cứu văn hóa dân gian |

Cả bốn đều là từ, nhưng có cấu trúc hình thái khác nhau.

**Câu hỏi:** Tại sao *greenhouse* là compound word, còn *folklorist* là compound-complex word?

### 1.1. Definition – Định nghĩa

**Word** là đơn vị lời nói nhỏ nhất có thể đứng độc lập.

Mỗi từ gồm một hoặc nhiều morphemes.

```mermaid
flowchart TD
    A["Word"] --> B["Một morpheme"]
    A --> C["Nhiều morphemes"]
    B --> B1["book, car, see"]
    C --> C1["servant, impossible"]
```

Morpheme là đơn vị nhỏ nhất mang nghĩa hoặc chức năng ngữ pháp, nhưng không nhất thiết đứng độc lập.

| Feature | Word | Morpheme |
| --- | --- | --- |
| Mang nghĩa hoặc chức năng ngữ pháp | Có | Có |
| Có thể đứng độc lập | Có, theo định nghĩa đang học | Không nhất thiết |
| Có thể chứa nhiều morphemes | Có | Không |
| Example | impossible | im-, possible |

### 1.2. Classification of Words

Dựa trên cấu trúc hình thái, từ tiếng Anh gồm bốn nhóm.

```mermaid
flowchart TD
    A["English Words"] --> B["Simple"]
    A --> C["Complex"]
    A --> D["Compound"]
    A --> E["Compound-complex"]
    B --> B1["book"]
    C --> C1["eraser"]
    D --> D1["greenhouse"]
    E --> E1["folklorist"]
```

#### A. Simple Words – Từ đơn

Simple words chỉ chứa một free morpheme.

| Word | Number of morphemes |
| --- | --- |
| stay | 1 |
| flee | 1 |
| long | 1 |
| spirit | 1 |

Lưu ý: *spirit* có hai âm tiết nhưng chỉ chứa một morpheme. Đừng nhầm số âm tiết với số hình vị.

#### B. Complex Words – Từ phức

Complex words chứa các thành tố trực tiếp gồm:

- Một bound form và một free form.
- Hai bound forms.

| Word | Structure | Thành phần |
| --- | --- | --- |
| eraser | erase + -er | Free + Bound |
| impossible | im- + possible | Bound + Free |
| matricide | matri- + -cide | Bound + Bound |
| televise | tele- + -vise | Bound + Bound |
| telephone | tele- + phone | Bound + Free |

Ví dụ:

```mermaid
flowchart TD
    A["eraser"] --> B["erase — Free"]
    A --> C["-er — Bound"]
```

*Erase* có thể đứng độc lập, còn *-er* phải kết hợp với base.

#### C. Compound Words – Từ ghép

Compound words kết hợp hai hoặc nhiều free forms.

| Word | Structure |
| --- | --- |
| greenhouse | green + house |
| well-known | well + known |
| attorney general | attorney + general |
| housewife | house + wife |
| happy-go-lucky | happy + go + lucky |
| spic-and-span | spic + and + span |

Compound words có ba hình thức viết phổ biến:

| Form | Example |
| --- | --- |
| Closed compound – Viết liền | greenhouse |
| Hyphenated compound – Có gạch nối | well-known |
| Open compound – Viết cách | attorney general |

Khoảng trắng hoặc dấu gạch nối không quyết định một cấu trúc có phải compound word hay không.

#### D. Compound-complex Words – Từ ghép phức

Compound-complex words kết hợp compounding và affixation.

Ví dụ: *folklorist*.

```mermaid
flowchart TD
    A["folklorist"] --> B["folklore"]
    A --> C["-ist"]
    B --> D["folk"]
    B --> E["lore"]
```

*Folk* và *lore* kết hợp thành compound word *folklore*. Sau đó, hậu tố *-ist* tạo danh từ chỉ người nghiên cứu lĩnh vực này.

### So sánh bốn nhóm

| Type | Cấu trúc điển hình | Example |
| --- | --- | --- |
| Simple | Một free morpheme | book |
| Complex | Base + affix hoặc các bound forms | kindness |
| Compound | Free form + free form | housewife |
| Compound-complex | Compound + affix | folklorist |

### Luyện tập 1

quiz-deck

`S13-P1-01 | single_choice | Tại sao spirit được phân loại là simple word dù có hai âm tiết? | Vì chỉ chứa một free morpheme | Vì chứa hai free morphemes | Vì chứa một hậu tố | Vì không mang nghĩa | 1 | Số lượng morphemes không phụ thuộc vào số lượng âm tiết.
S13-P1-02 | single_choice | Từ blackbird được tạo từ black và bird thuộc nhóm nào? | Simple | Complex | Compound | Compound-complex | 3 | Black và bird đều là free forms kết hợp thành từ ghép.
S13-P1-03 | single_choice | Một sinh viên phân loại folklorist là compound word thuần túy. Cần sửa thế nào? | Folklorist là simple word | Folklorist là compound-complex word vì có folklore và -ist | Folklorist không chứa morpheme | Folklorist chỉ chứa hai bound forms | 2 | Folklorist kết hợp cấu trúc từ ghép với hậu tố phái sinh.`

## 2. Compound Words – Cấu trúc và dấu hiệu nhận biết

### 2.1. Implied Grammatical Structures

Quan sát từ *earthquake*:

- Earthquake: Động đất.
- The earth quakes: Trái đất rung chuyển.

Compound word có thể hàm chứa một quan hệ ngữ pháp mà không cần thành câu hoàn chỉnh.

| Implied structure | Compound | Quan hệ ngữ pháp |
| --- | --- | --- |
| Subject + Verb | earthquake, crybaby | Earth quakes, baby cries |
| Verb + Object | killjoy | Kills joy |
| Verb + Adverbial | stopover, downpour | Stops over, pours down |
| Verb + Adverbial | stay-at-home, underestimate | Stays at home, estimates too low |
| Subject + Be + Adjectival | high chair | Chair is high |
| Subject + Be + Nominal | girlfriend | Friend is a girl |
| Subject + Be + Adverbial | ingroup | Group is in |
| Prepositional phrase | extrasensory | Beyond the senses |
| Quan hệ với Prepositional phrase | treetop | Top of the tree |
| Coordination | give-and-take | Give and take |

Những cấu trúc này giải thích quan hệ nghĩa giữa các thành phần.

### 2.2. Compound Words vs. Grammatical Structures

So sánh hai câu:

- She is a **sweetheart**. → Cô ấy là một người đáng yêu.
- She has a **sweet heart**. → Cô ấy có một trái tim nhân hậu.

Cả hai đều chứa *sweet* và *heart*, nhưng cách kết hợp khác nhau.

```mermaid
flowchart TD
    A["sweetheart — Compound"] --> B["sweetheart"]
    C["sweet heart — Phrase"] --> D["sweet — Modifier"]
    C --> E["heart — Head"]
```

Có ba dấu hiệu chính phân biệt compound words và grammatical structures.

#### Dấu hiệu 1: Separability – Khả năng tách

Ta không thể tùy ý chèn thêm từ vào giữa compound word mà vẫn giữ nguyên cấu trúc và nghĩa ban đầu.

| Compound | Grammatical structure |
| --- | --- |
| sweetheart | sweet heart |
| Không thể tùy ý chèn *kind* vào giữa | sweet, kind heart |

#### Dấu hiệu 2: Modification – Khả năng bổ nghĩa

Trong grammatical structure, người nói có thể bổ nghĩa riêng cho một thành phần.

| Sentence | Kết quả |
| --- | --- |
| It was a softball. | Đúng |
| It was a very softball. | Sai |
| It was a very soft ball. | Đúng |

*Softball* là một đơn vị từ vựng. Trong *soft ball*, trạng từ *very* bổ nghĩa riêng cho tính từ *soft*.

#### Dấu hiệu 3: Stress Pattern – Trọng âm

Nhiều compound nouns nhấn trọng âm chính ở thành phần đầu, trong khi cụm tính từ và danh từ thường nhấn trọng âm chính ở danh từ khi phát âm trung tính.

Compound word

**ˈbluebird**

Một loại chim.

Grammatical structure

**blue ˈbird**

Một con chim màu xanh.

| Feature | Compound word | Grammatical structure |
| --- | --- | --- |
| Separability | Khó tách hoặc chèn từ | Có thể chèn từ phù hợp |
| Modification | Khó bổ nghĩa riêng từng thành phần | Có thể bổ nghĩa riêng |
| Stress | Thường nhấn thành phần đầu (compound nouns) | Thường nhấn danh từ (cụm Adj + N) |
| Meaning | Một đơn vị từ vựng | Nghĩa kết hợp theo ngữ pháp |

Trọng âm chỉ là dấu hiệu hỗ trợ, không phải quy tắc tuyệt đối cho mọi compound word.

### Luyện tập 2

quiz-deck

`S13-P2-01 | single_choice | Compound word killjoy hàm chứa quan hệ ngữ pháp nào? | Subject + Verb | Coordination | Subject + Be + Adjectival | Verb + Object | 4 | Killjoy hàm chứa quan hệ kills joy.
S13-P2-02 | single_choice | Cấu trúc nào cho phép very bổ nghĩa trực tiếp cho soft? | A very soft ball | A very softball | A softball | A softballs | 1 | Soft là tính từ độc lập trong grammatical structure soft ball.
S13-P2-03 | single_choice | Một sinh viên cho rằng attorney general không phải compound word vì được viết cách. Sai ở đâu? | Compound words luôn viết liền | Compound words có thể được viết cách | Attorney general chỉ có một morpheme | Compound words luôn chứa suffix | 2 | Open compounds có thể chứa khoảng trắng giữa các thành phần.`

## Quay lại câu hỏi ban đầu

*Greenhouse* là compound word vì gồm hai free forms. *Folklorist* là compound-complex word vì kết hợp compound word *folklore* với hậu tố *-ist*.

**Dấu hiệu tự kiểm tra:** Xác định cấu trúc bên trong từ thay vì chỉ nhìn cách viết.

## Mental Model – Quy trình phân loại từ

```mermaid
flowchart TD
    A["Phân tích word"] --> B{"Chỉ một free morpheme?"}
    B -->|"Yes"| C["Simple"]
    B -->|"No"| D{"Có cấu trúc ghép?"}
    D -->|"No"| E["Complex"]
    D -->|"Yes"| F{"Có thêm affix?"}
    F -->|"No"| G["Compound"]
    F -->|"Yes"| H["Compound-complex"]
```

Áp dụng IC Division đã học ở buổi 12 để xác định cấu trúc trước khi phân loại từ.

**Lưu ý:** Bài học sửa hai điểm chưa chính xác trong tài liệu: compound words thường gồm hai free forms, không bắt buộc ba; *treetop* hàm chứa quan hệ *top of the tree*, trong đó *top* là danh từ, không phải tính từ. Bài giữ một số ví dụ như *extrasensory* để minh họa quan hệ nghĩa, dù cấu trúc hình thái xếp chúng vào complex word.

## Ôn tập tổng hợp

quiz-deck

`S13-R01 | single_choice | Từ mountain chứa một free morpheme và không có affix. Nó thuộc nhóm nào? | Simple | Complex | Compound | Compound-complex | 1 | Simple word chỉ chứa một free morpheme.
S13-R02 | single_choice | Từ development được cấu tạo từ develop và -ment thuộc nhóm nào? | Simple | Compound | Complex | Compound-complex | 3 | Development chứa một free form và một bound form.
S13-R03 | single_choice | Từ bedroom được cấu tạo từ bed và room thuộc nhóm nào? | Complex | Compound | Simple | Compound-complex | 2 | Bed và room là hai free forms tạo thành compound word.
S13-R04 | single_choice | Từ footballer được cấu tạo từ football và -er thuộc nhóm nào? | Simple | Complex không có cấu trúc ghép | Compound thuần túy | Compound-complex | 4 | Footballer chứa compound football và hậu tố -er.
S13-R05 | single_choice | Compound word downpour hàm chứa quan hệ ngữ pháp nào? | Verb + Adverbial | Verb + Object | Subject + Be + Nominal | Coordination | 1 | Downpour hàm chứa quan hệ pours down.
S13-R06 | single_choice | Compound word give-and-take minh họa quan hệ ngữ pháp nào? | Subject + Verb | Verb + Object | Coordination | Subject + Be + Adjectival | 3 | Give và take được kết hợp bằng quan hệ đẳng lập.
S13-R07 | single_choice | Một sinh viên phân loại unhappy là compound word vì chứa hai morphemes. Cần sửa thế nào? | Unhappy là simple word | Unhappy là complex word vì un- là bound form | Unhappy là compound-complex word | Unhappy không chứa affix | 2 | Compound word cần cấu trúc ghép còn unhappy được tạo bằng prefixation.
S13-R08 | single_choice | Một sinh viên cho rằng từ có ba âm tiết chắc chắn là complex word. Sai ở đâu? | Complex words luôn có hai âm tiết | Simple words không có âm tiết | Compound words luôn có ba âm tiết | Phải xét morphemes thay vì số âm tiết | 4 | Số âm tiết không quyết định cấu trúc hình thái của từ.
S13-R09 | single_choice | Một sinh viên dùng a very greenhouse để diễn đạt một ngôi nhà rất xanh. Cách sửa phù hợp là gì? | A very green house | A greenhouse very | A very greenhouses | A green very house | 1 | Very có thể bổ nghĩa cho tính từ green trong cụm green house.
S13-R10 | single_choice | Có thể phân biệt mọi compound word với grammatical structure chỉ bằng trọng âm không? | Có vì mọi compound đều nhấn âm đầu | Có nếu từ có hai âm tiết | Không vì cần xét thêm cấu trúc và khả năng bổ nghĩa | Không vì compound words không có trọng âm | 3 | Trọng âm là dấu hiệu hữu ích nhưng có ngoại lệ.`

**Sau bài này tôi**

- **Hiểu gì:** Word, Simple Word, Complex Word, Compound Word và Compound-complex Word.
- **Làm được gì:** Phân tích cấu trúc hình thái, phân loại từ và phân biệt từ ghép với cụm từ.
- **Áp dụng ở đâu:** Word Classification, IC Division, Word Formation và bài thi English Morphology.