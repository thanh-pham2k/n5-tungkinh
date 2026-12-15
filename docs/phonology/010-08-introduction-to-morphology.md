# 08 – Introduction to Morphology (Nhập môn hình thái học)

## TL;DR

- **Morpheme:** Đơn vị nhỏ nhất mang nghĩa hoặc chức năng ngữ pháp.
- **Free & Bound Morphemes:** Hình vị đứng độc lập hoặc kết hợp với hình vị khác.
- **Base & Affix:** Phân tích thành phần mang nghĩa chính và các phụ tố để hiểu cách cấu tạo từ.

## 1. Morphemes – Hình vị

Quan sát ba từ: *play*, *played* và *preview*.

| Word | Thành phần | Ý nghĩa |
| --- | --- | --- |
| play | play | Chơi |
| played | play + ed | Đã chơi |
| preview | pre + view | Xem trước |

Trong *played*, phần *play* mang nghĩa hành động, còn *-ed* biểu thị thời quá khứ.

**Câu hỏi:** Từ *friendliness* chứa bao nhiêu đơn vị mang nghĩa? Làm thế nào để xác định?

### 1.1. Definition – Định nghĩa

**Morphology** (hình thái học) nghiên cứu cấu trúc bên trong của từ và cách hình thành từ.

**Morpheme** (hình vị) là đơn vị nhỏ nhất mang nghĩa hoặc chức năng ngữ pháp.

Một morpheme đáp ứng ba tiêu chí:

- Có nghĩa hoặc chức năng ngữ pháp.
- Không thể chia nhỏ hơn thành các đơn vị có nghĩa tương ứng.
- Xuất hiện trong những môi trường khác nhau với nghĩa ổn định.

Ví dụ: *re-* mang nghĩa «lại» trong *rewrite*, *rebuild* và *reconsider*.

```mermaid
flowchart TD
  A["re-: again"] --> B["rewrite"]
  A --> C["rebuild"]
  A --> D["reconsider"]
```

Dù kết hợp với các từ khác nhau, *re-* vẫn giữ nghĩa ổn định.

### 1.2. Morpheme vs. Syllable vs. Phoneme

Không xác định số morphemes dựa trên số âm tiết hoặc số âm vị.

| Concept | Đơn vị phân tích | Example |
| --- | --- | --- |
| Phoneme | Âm vị phân biệt nghĩa | /k/, /æ/, /t/ |
| Syllable | Âm tiết | cat |
| Morpheme | Đơn vị mang nghĩa | cat, -s |

Ví dụ, *cats* /kæts/ có:

- 4 phonemes: /k/, /æ/, /t/, /s/.
- 1 syllable: /kæts/.
- 2 morphemes: *cat* + *-s*.

### 1.3. Free and Bound Morphemes

Ta chia morphemes thành hai nhóm dựa trên khả năng đứng độc lập.

```mermaid
flowchart TD
  A["Morphemes"] --> B["Free morphemes"]
  A --> C["Bound morphemes"]
  B --> B1["play, view, friend"]
  C --> C1["pre-, re-, -ed, -ness"]
```

| Type | Đặc điểm | Ví dụ |
| --- | --- | --- |
| Free morpheme | Đứng độc lập với nghĩa riêng | play, view, friend |
| Bound morpheme | Phải kết hợp với thành phần khác | pre-, -ed, -ness |

Phân tích các ví dụ:

| Word | Free morpheme | Bound morpheme |
| --- | --- | --- |
| preview | view | pre- |
| played | play | -ed |
| consent | ∅ | con-, -sent |

Trong cách phân tích hình thái có nguồn gốc Latin của *consent*, cả *con-* và *-sent* đều là bound morphemes. Thành phần *-sent* ở đây không phải từ *sent* mang nghĩa «đã gửi».

Dấu gạch ngang cho biết vị trí kết hợp:

- *pre-* đứng trước thành phần khác.
- *-ed* đứng sau thành phần khác.

### Luyện tập 1

quiz-deck

`S08-P1-01 | single_choice | Đặc điểm nào giúp xác định -ed trong played là một morpheme? | Nó có hai chữ cái | Nó biểu thị chức năng ngữ pháp quá khứ | Nó luôn tạo một âm tiết | Nó có thể đứng độc lập | 2 | Morpheme có thể mang chức năng ngữ pháp thay vì nghĩa từ vựng.
S08-P1-02 | single_choice | Từ unhappy gồm những loại morpheme nào? | Hai free morphemes | Hai bound morphemes | Một morpheme duy nhất | Một bound morpheme và một free morpheme | 4 | Un- không đứng độc lập còn happy có thể đứng độc lập.
S08-P1-03 | single_choice | Một sinh viên cho rằng dogs chỉ có một morpheme vì có một âm tiết. Cần sửa thế nào? | Dogs có hai morphemes là dog và -s | Dogs có bốn morphemes | Dogs không có morpheme | Mỗi âm vị là một morpheme | 1 | Số morphemes được xác định theo nghĩa và chức năng ngữ pháp.`

## 2. Bases and Affixes – Cơ sở từ và phụ tố

Biết số lượng morphemes chưa đủ; ta cần hiểu vai trò của từng thành phần khi cấu tạo từ.

### 2.1. Base – Cơ sở từ

Quan sát:

| Word | Base | Thành phần bổ sung |
| --- | --- | --- |
| react | act | re- |
| active | act | -ive |
| fertilize | fertile | -ize |

**Base** là thành phần tiếp nhận phụ tố (prefix hoặc suffix) để tạo từ mới, đồng thời mang nghĩa chính của cấu trúc đang xét.

- **Free base** (cơ sở tự do): có thể đứng độc lập như một từ hoàn chỉnh, ví dụ *act*, *fertile*, *hope*, *care*.
- **Bound base** (cơ sở ràng buộc): không đứng độc lập được mà phải kết hợp với phụ tố hoặc cơ sở khác, ví dụ *wolv-* (trong *wolves*), *-ject* (trong *reject*, *inject*), *bio-* (trong *biology*).

Ngoài ra, **base không nhất thiết chỉ gồm một morpheme**. Khi từ có nhiều tầng phụ tố, chính phần đã gắn phụ tố trước đó lại trở thành base cho phụ tố tiếp theo (ví dụ: *care* → *careful* → *carefully*, nên base trực tiếp của *-ly* là *careful*, không phải *care*).

#### Ba cách nhận diện Base

| Dấu hiệu | Giải thích nhanh | Example |
| --- | --- | --- |
| Kết hợp trực tiếp với prefix hoặc suffix | Thử tách phụ tố đầu/cuối; phần còn lại mang nghĩa gốc chính là base | *re- + act* → *react*; *act + -ive* → *active*; *fertile + -ize* → *fertilize* |
| Là biến thể của một hình vị có dạng tự do | Khi gắn phụ tố, base có thể biến đổi nhẹ về âm hoặc chữ viết nhưng vẫn là cùng một hình vị | *dep-* (từ *deep*) trong *depth*; *wolv-* (từ *wolf*) trong *wolves* |
| Có nguồn gốc từ ngôn ngữ khác (Hy Lạp, La-tinh...) | Nhiều gốc từ ngoại lai không đứng một mình trong tiếng Anh nhưng vẫn mang nghĩa chính và nhận phụ tố | *bio-* + *metrics* (*biometrics*), *micro-* + *cosm* (*microcosm*), *phraseo-* + *-logy* (*phraseology*) |

Trong *wolves*, phần *wolv-* là biến thể của *wolf*. Những biến thể hình thức của cùng một morpheme được gọi là **allomorphs** (biến thể hình vị).

### 2.2. Affix – Phụ tố

**Affix** là bound morpheme gắn vào base để bổ sung nghĩa hoặc chức năng ngữ pháp.

```mermaid
flowchart TD
  A["Affixes"] --> B["Prefix"]
  A --> C["Infix"]
  A --> D["Suffix"]
  B --> B1["Before base"]
  C --> C1["Inside base"]
  D --> D1["After base"]
```

| Type | Vị trí | Ví dụ |
| --- | --- | --- |
| Prefix | Trước base | re-consider |
| Infix | Bên trong base | Không phổ biến trong tiếng Anh |
| Suffix | Sau base | noise + -y → noisy |

#### Prefix – Tiền tố

Tiếng Anh có khoảng 75 prefixes theo thống kê của khóa học, bổ sung ý nghĩa tương tự giới từ hoặc trạng từ.

| Prefix | Meaning | Example |
| --- | --- | --- |
| im- | Vào trong, hướng vào | import |
| re- | Lại, trở lại | reconsider |
| pre- | Trước | preview |
| un- | Không, phủ định | unhappy |

#### Infix – Trung tố

Infix chèn vào bên trong một từ hoặc base.

Tiếng Anh không có hệ thống infix sản sinh như prefix và suffix.

#### Suffix – Hậu tố

Suffix đứng sau base, bổ sung nghĩa hoặc chức năng ngữ pháp.

| Word | Base | Suffix |
| --- | --- | --- |
| shrinkage | shrink | -age |
| failure | fail | -ure |
| noisy | noise | -y |
| realize | real | -ize |
| nails | nail | -s |
| dreamed | dream | -ed |

### 2.3. Multiple Affixes – Nhiều phụ tố

Một từ có thể chứa nhiều affixes. Suffixes kết hợp liên tiếp, đôi khi đến ba hoặc bốn hậu tố.

Xét từ *friendliness*:

```mermaid
flowchart TD
  A["friendliness"] --> B["friendly"]
  A --> C["-ness"]
  B --> B1["friend"]
  B --> B2["-ly"]
```

Quá trình hình thành:

| Step | Formation | Meaning |
| --- | --- | --- |
| 1 | friend | Người bạn |
| 2 | friend + -ly | Thân thiện |
| 3 | friendly + -ness | Sự thân thiện |

Lưu ý: *y* chuyển thành *i* khi thêm *-ness* trong trường hợp này.

Base của *-ly* là *friend*, nhưng base của *-ness* là *friendly*. Như vậy, base không nhất thiết chỉ gồm một morpheme.

Tương tự, *unreliable* chứa nhiều phụ tố:

```mermaid
flowchart TD
  A["unreliable"] --> B["un-"]
  A --> C["reliable"]
  C --> C1["rely"]
  C --> C2["-able"]
```

Tài liệu liệt kê *un-* và *re-* là hai prefixes trong *unreliable*. Tuy nhiên, khi phân tích cấu tạo từ tiếng Anh hiện đại, nên xem *rely* là base và không tự động tách *re-* nếu không chứng minh được nghĩa của thành phần còn lại.

### Luyện tập 2

quiz-deck

`S08-P2-01 | single_choice | Thành phần nào là prefix trong reconsider? | consider | -er | re- | -der | 3 | Re- đứng trước base consider và mang nghĩa lại.
S08-P2-02 | single_choice | Base trực tiếp của hậu tố -ness trong kindness là gì? | kind | kin | -ness | kindness | 1 | Hậu tố -ness được gắn vào kind để tạo kindness.
S08-P2-03 | single_choice | Một sinh viên cho rằng base của -ness trong friendliness là friend. Cần sửa thế nào? | Base là -ly | Base trực tiếp là friendly | Base là -ness | Friendliness không có base | 2 | Friend kết hợp với -ly trước rồi friendly kết hợp với -ness.`

## Quay lại câu hỏi ban đầu

*Friendliness* chứa ba morphemes: *friend*, *-ly* và *-ness*. Trong đó, *friend* là free morpheme; hai thành phần còn lại là bound morphemes.

**Dấu hiệu tự kiểm tra:** Khi tách một từ, kiểm tra nghĩa, khả năng đứng độc lập và thứ tự kết hợp của từng thành phần.

Không phải mọi chuỗi chữ giống prefix hoặc suffix đều là affix. Ví dụ, không thể tách *uncle* thành *un-* và *cle* theo nghĩa phủ định.

## Tổng hợp kiến thức

| Concept | Câu hỏi nhận diện | Example |
| --- | --- | --- |
| Morpheme | Đơn vị nhỏ nhất mang nghĩa là gì? | play, -ed |
| Free morpheme | Có thể đứng độc lập không? | friend |
| Bound morpheme | Có phải kết hợp với thành phần khác không? | -ness |
| Base | Phụ tố gắn vào đâu? | friendly |
| Affix | Thành phần nào bổ sung nghĩa hoặc chức năng? | -ness |
| Prefix | Có đứng trước base không? | re- |
| Infix | Có nằm bên trong base không? | Hiếm trong tiếng Anh |
| Suffix | Có đứng sau base không? | -ed |
| Allomorph | Có phải biến thể của cùng một hình vị không? | wolf – wolv- |

## Ôn tập tổng hợp

quiz-deck

`S08-R01 | single_choice | Từ replayed chứa bao nhiêu morphemes? | 1 | 2 | 3 | 4 | 3 | Replayed gồm ba hình vị re-, play và -ed.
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

- **Hiểu gì:** Morpheme, free morpheme, bound morpheme, base, affix và allomorph.
- **Làm được gì:** Đếm hình vị, xác định phụ tố và phân tích thứ tự cấu tạo từ.
- **Áp dụng ở đâu:** Phân tích hình thái học, học từ vựng và ôn thi English Morphology.
