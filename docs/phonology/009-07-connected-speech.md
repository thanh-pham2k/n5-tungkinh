# 07 – Connected Speech (Lời nói liên tục)

## TL;DR

- **Rhythm:** Tiếng Anh tổ chức nhịp điệu dựa trên các âm tiết mang trọng âm.
- **Assimilation, Elision, Linking:** Khi nói liên tục, âm có thể biến đổi, biến mất hoặc nối với âm tiếp theo.
- **Ứng dụng:** Phân tích biến đổi âm thanh trong câu và nghe hiểu tiếng Anh tự nhiên dễ hơn.

## 1. Rhythm and Assimilation – Nhịp điệu và đồng hóa âm

Nghe một người Anh nói *Good morning*, bạn mong đợi [ɡʊd mɔːnɪŋ], nhưng lại nghe gần giống [ɡʊb mɔːnɪŋ].

Tại sao [d] biến thành [b]? Người nói có phát âm sai không?

Câu trả lời nằm ở cách các âm phối hợp trong lời nói liên tục (**connected speech**).

### 1.1. Rhythm – Nhịp điệu

Khi nói, chúng ta không phát âm mọi âm tiết với cùng độ dài và mức độ nhấn mạnh.

Có hai mô hình nhịp điệu chính:

| Type | Đặc điểm |
| --- | --- |
| Syllable-timed rhythm | Các âm tiết cách nhau những khoảng thời gian đều đặn. |
| Stress-timed rhythm | Các âm tiết mang trọng âm cách nhau những khoảng thời gian đều đặn. |

Tiếng Anh là ngôn ngữ có **stress-timed rhythm**.

Hai mô hình trên minh họa xu hướng nhịp điệu, không phải phép đo thời gian thực tế.

Người nói lướt nhanh và nhẹ qua các âm tiết không mang trọng âm giữa những âm tiết mang trọng âm.

Đây là xu hướng, không phải quy luật thời gian tuyệt đối.

### 1.2. Assimilation – Đồng hóa âm

Khi phát âm *good morning*, miệng chuẩn bị tạo âm hai môi /m/ ngay sau âm lợi /d/, khiến /d/ biến thành [b].

```mermaid
flowchart LR
  A["good morning"] --> B["/d/ + /m/"]
  B --> C["[b] + [m]"]
  C --> D["[ɡʊb mɔːnɪŋ]"]
```

**Assimilation** là hiện tượng một âm đổi cách phát âm dưới ảnh hưởng của âm xung quanh.

#### Phân loại theo hướng thay đổi

| Type | Cơ chế | Example |
| --- | --- | --- |
| Regressive assimilation | Âm sau ảnh hưởng âm trước | light blue → [laɪb bluː] |
| Progressive assimilation | Âm trước ảnh hưởng âm sau | in the → [ɪn nə] |

```mermaid
flowchart TD
  A["Direction of assimilation"] --> B["Regressive"]
  A --> C["Progressive"]
  B --> B1["/t/ ← /b/"]
  B1 --> B2["light blue"]
  C --> C1["/n/ → /ð/"]
  C1 --> C2["in the"]
```

Regressive assimilation phổ biến hơn trong các ví dụ đang học.

#### Phân loại theo đặc điểm bị thay đổi

**A. Assimilation of Place – Đồng hóa vị trí cấu âm**

Âm đổi vị trí cấu âm để gần với âm tiếp theo.

| Original | Becomes | Example |
| --- | --- | --- |
| /t/ | [p] | that person → [ðæp pɜːsn̩] |
| /d/ | [b] | good morning → [ɡʊb mɔːnɪŋ] |
| /n/ | [m] | brown paper → [braʊm peɪpə] |
| /t/ | [k] | that case → [ðæk keɪs] |
| /d/ | [ɡ] | good cook → [ɡʊɡ kʊk] |
| /n/ | [ŋ] | tin can → [tɪŋ kæn] |
| /t/ | [t̪] | that thing → [ðæt̪ θɪŋ] |
| /d/ | [d̪] | good things → [ɡʊd̪ θɪŋz] |
| /n/ | [n̪] | one thousand → [wʌn̪ θaʊzn̩d] |

```mermaid
flowchart TD
  A["Alveolar /t, d, n/"] --> B["Before bilabial"]
  A --> C["Before velar"]
  A --> D["Before dental"]
  B --> B1["[p, b, m]"]
  C --> C1["[k, ɡ, ŋ]"]
  D --> D1["[t̪, d̪, n̪]"]
```

Quan sát âm đứng sau để dự đoán vị trí cấu âm mới.

**B. Assimilation of Manner – Đồng hóa phương thức cấu âm**

Âm đổi cách cản luồng hơi.

| Change | Example |
| --- | --- |
| Plosive → Fricative | that side → [ðæs saɪd] |
| Plosive → Nasal | good night → [ɡʊn naɪt] |

Trong *good night*, âm tắc /d/ chuyển thành âm mũi [n] dưới ảnh hưởng của /n/.

**C. Assimilation of Voicing – Đồng hóa tính hữu thanh**

Âm hữu thanh mất một phần hoặc toàn bộ tính hữu thanh dưới ảnh hưởng của âm vô thanh tiếp theo.

Ví dụ:

*news* /njuːz/ → *newspaper* /ˈnjuːspeɪpə/.

Âm /z/ chuyển thành /s/ trước /p/ trong từ ghép này. Qua ranh giới từ, đồng hóa hữu thanh trong tiếng Anh có phạm vi hẹp hơn đồng hóa vị trí.

### Luyện tập 1

quiz-deck

`S07-P1-01 | single_choice | Đặc điểm chính của stress-timed rhythm là gì? | Mọi âm tiết có độ dài bằng nhau | Các âm tiết mang trọng âm có xu hướng xuất hiện cách nhau tương đối đều | Mọi từ đều mang trọng âm | Các phụ âm luôn bị lược bỏ | 2 | Stress-timed rhythm tổ chức nhịp điệu chủ yếu quanh các âm tiết mang trọng âm.
S07-P1-02 | single_choice | Trong ten boys được phát âm [tem bɔɪz], hiện tượng nào xảy ra? | Progressive assimilation of manner | Assimilation of voicing | Regressive assimilation of place | Vowel elision | 3 | Âm /n/ chuyển thành [m] dưới ảnh hưởng của âm hai môi /b/ đứng sau.
S07-P1-03 | single_choice | Một sinh viên cho rằng good night thành [ɡʊn naɪt] chỉ thay đổi vị trí cấu âm. Cần sửa thế nào? | Đây là assimilation of manner vì âm tắc chuyển thành âm mũi | Đây là vowel elision | Đây là assimilation of voicing | Không có sự thay đổi âm | 1 | /d/ và /n/ đều là âm lợi nhưng khác phương thức cấu âm.`

## 2. Elision and Linking – Lược âm và nối âm

Assimilation giúp các âm dễ phối hợp hơn. Ngoài ra, người nói còn bỏ bớt âm hoặc nối các âm liền nhau.

### 2.1. Elision – Lược âm

Khi nói nhanh, *tonight* /təˈnaɪt/ rút gọn thành [tˈnaɪt].

```mermaid
flowchart LR
  A["/təˈnaɪt/"] -- "/ə/ → ∅" --> B["[tˈnaɪt]"]
```

**Elision** là hiện tượng lược bỏ một âm trong lời nói liên tục, nhất là khi nói nhanh hoặc thân mật.

| Type | Original | After elision |
| --- | --- | --- |
| Vowel elision | tonight /təˈnaɪt/ | [tˈnaɪt] |
| Consonant elision | eight tins /eɪt tɪnz/ | [eɪ tɪnz] |

Các trường hợp hay gặp:

| Rule | Example |
| --- | --- |
| Lược nguyên âm yếu | tonight → [tˈnaɪt] |
| Lược nguyên âm trước phụ âm tạo âm tiết | bottle → [ˈbɒtl̩] |
| Đơn giản hóa cụm phụ âm phức tạp | next day → [neks deɪ] |
| Lược /v/ trong *of* trước phụ âm | lots of money → [lɒts ə mʌni] |

Elision không bắt buộc. Người nói vẫn giữ nguyên các âm khi phát âm cẩn thận.

### 2.2. Linking – Nối âm

Đọc *pick it up* mà không dừng giữa các từ.

```mermaid
flowchart LR
  A["pick /pɪk/"] --> B["it /ɪt/"]
  B --> C["up /ʌp/"]
```

Người nói nối liền phụ âm cuối của mỗi từ với nguyên âm đầu của từ tiếp theo.

**Linking** là hiện tượng kết nối các âm hoặc từ để lời nói diễn ra liền mạch.

#### Năm quy tắc nối âm

| Rule | Example | Cơ chế |
| --- | --- | --- |
| Consonant + Vowel | pick‿it | Nối phụ âm cuối với nguyên âm đầu. |
| Identical Consonants | big‿game | Hai phụ âm giống nhau dùng chung một lần đóng cơ quan cấu âm. |
| Linking /r/ | far‿away | /r/ xuất hiện trước nguyên âm tiếp theo. |
| Intrusive /r/ | law‿and order | [r] xuất hiện dù không có chữ r. |
| Vowel + Vowel | see‿it, go‿out | Xuất hiện âm chuyển tiếp giống [j] hoặc [w]. |

Ta phân tích **linking /r/ và intrusive /r/** trong các accent non-rhotic, như mô hình Anh–Anh truyền thống.

| Type | Example | Pronunciation |
| --- | --- | --- |
| Linking /r/ | far away | [fɑːr əweɪ] |
| Intrusive /r/ | law and order | [lɔːr ən ɔːdə] |
| Linking [j] | see it | [siːj ɪt] |
| Linking [w] | go out | [ɡəʊw aʊt] |

Các âm chuyển tiếp [j], [w] không nhất thiết là phụ âm độc lập thêm vào.

### 2.3. Phân biệt Assimilation, Elision và Linking

**Assimilation**

Âm biến đổi

brown paper → [braʊm peɪpə]

**Elision**

Âm biến mất

tonight → [tˈnaɪt]

**Linking**

Các âm nối liền

pick‿it → [pɪkɪt]

Một cụm từ có thể chứa nhiều hiện tượng cùng lúc. Ví dụ, *want to* → [wɒnə] liên quan đến cả giảm âm và lược âm, không chỉ assimilation.

### Luyện tập 2

quiz-deck

`S07-P2-01 | single_choice | Trong last night được phát âm [lɑːs naɪt], hiện tượng nào xảy ra? | Linking | Progressive assimilation | Stress shift | Consonant elision | 4 | Âm /t/ bị lược bỏ để đơn giản hóa cụm phụ âm.
S07-P2-02 | single_choice | Trong mô hình non-rhotic, far away có thể chứa hiện tượng nào? | Linking /r/ | Intrusive /r/ | Vowel elision | Assimilation of manner | 1 | Âm /r/ xuất hiện khi far đứng trước từ bắt đầu bằng nguyên âm.
S07-P2-03 | single_choice | Một sinh viên phân tích turn off thành assimilation vì hai từ được đọc liền nhau. Cần sửa thế nào? | Đây là vowel elision | Đây là progressive assimilation | Đây là consonant-to-vowel linking | Đây là assimilation of voicing | 3 | Phụ âm cuối /n/ được nối với nguyên âm đầu của off mà không cần đổi đặc điểm cấu âm.`

## Quay lại câu hỏi ban đầu

Người nói phát âm *good morning* thành [ɡʊb mɔːnɪŋ] vì /d/ chịu ảnh hưởng của /m/. Đây là **regressive assimilation of place**, không phải lỗi phát âm.

Khi phân tích connected speech, hãy so sánh cách phát âm riêng lẻ với cách phát âm trong câu.

## Mental Model

```mermaid
flowchart TD
  A["Connected Speech"] --> B["Rhythm"]
  A --> C["Assimilation"]
  A --> D["Elision"]
  A --> E["Linking"]
  B --> B1["Syllable-timed"]
  B --> B2["Stress-timed"]
  C --> C1["Direction"]
  C --> C2["Consonant change"]
  C1 --> C1a["Regressive"]
  C1 --> C1b["Progressive"]
  C2 --> C2a["Place"]
  C2 --> C2b["Manner"]
  C2 --> C2c["Voicing"]
  D --> D1["Vowel loss"]
  D --> D2["Consonant loss"]
  E --> E1["Connecting sounds"]
```

*Lưu ý:* Bài học chuẩn hóa IPA và sửa lỗi diễn đạt về đồng hóa hữu thanh. Một số quy tắc elision và linking thiếu trong Markdown nguồn nên đã bổ sung theo ngữ âm học thông dụng. Chưa có ảnh gốc để xác nhận cách phân nhóm chính xác của giảng viên.

## Ôn tập tổng hợp

quiz-deck

`S07-R01 | single_choice | Trong green park được phát âm [ɡriːm pɑːk], hiện tượng nào xảy ra? | Regressive assimilation of place | Progressive assimilation of manner | Consonant elision | Intrusive linking | 1 | Âm lợi /n/ chuyển thành âm hai môi [m] trước /p/.
S07-R02 | single_choice | Trong white car được phát âm [waɪk kɑː], âm nào ảnh hưởng đến âm nào? | /t/ ảnh hưởng đến /k/ | /w/ ảnh hưởng đến /aɪ/ | /k/ ảnh hưởng đến /t/ | /r/ ảnh hưởng đến /k/ | 3 | Âm velar /k/ đứng sau làm /t/ chuyển sang [k].
S07-R03 | single_choice | Trong in the được phát âm [ɪn nə], hướng đồng hóa là gì? | Regressive | Progressive | Bidirectional | Không có đồng hóa | 2 | Âm /n/ đứng trước ảnh hưởng đến âm /ð/ đứng sau.
S07-R04 | single_choice | Trong most people được phát âm [məʊs piːpl̩], hiện tượng nào xảy ra? | Linking /r/ | Assimilation of voicing | Vowel elision | Consonant elision | 4 | Âm /t/ bị lược bỏ khỏi cụm phụ âm.
S07-R05 | single_choice | Trong take it easy, ranh giới giữa take và it minh họa quy tắc nào? | Final consonant to initial vowel | Intrusive /r/ | Identical consonants | Assimilation of manner | 1 | Phụ âm cuối /k/ được nối với nguyên âm đầu /ɪ/.
S07-R06 | single_choice | Trong idea of được phát âm với [r] giữa hai từ ở một accent non-rhotic, hiện tượng nào xảy ra? | Linking /r/ | Consonant elision | Intrusive /r/ | Assimilation of place | 3 | Âm [r] xuất hiện giữa hai nguyên âm dù idea không có chữ r.
S07-R07 | single_choice | Một sinh viên phân tích /n/ thành [ŋ] trước /k/ là assimilation of manner. Sai ở đâu? | Hai âm khác tính hữu thanh | Hai âm đều là nasal nhưng khác vị trí cấu âm | /n/ đã bị lược bỏ | /ŋ/ là nguyên âm | 2 | /n/ là alveolar nasal còn /ŋ/ là velar nasal.
S07-R08 | single_choice | Một sinh viên cho rằng mọi âm tiết trong tiếng Anh đều phải có thời lượng bằng nhau. Cần sửa thế nào? | Mọi phụ âm phải có độ dài bằng nhau | Mọi từ phải mang trọng âm | Tiếng Anh không có nhịp điệu | Tiếng Anh có xu hướng tổ chức nhịp quanh các âm tiết mang trọng âm | 4 | Stress-timed rhythm không yêu cầu mọi âm tiết có thời lượng bằng nhau.
S07-R09 | single_choice | Một sinh viên gọi sự biến mất của /v/ trong lots of books là assimilation. Cần sửa thế nào? | Đây là elision vì một âm bị lược bỏ | Đây là linking vì /v/ được giữ nguyên | Đây là assimilation of place | Đây là stress shift | 1 | Elision xảy ra khi một âm không còn được phát ra.
S07-R10 | single_choice | Có phải mọi người nói tiếng Anh đều bắt buộc sử dụng assimilation và elision trong mọi ngữ cảnh phù hợp không? | Có vì đây là quy tắc ngữ pháp | Có nếu câu chứa phụ âm | Không vì chúng phụ thuộc tốc độ nói, accent và ngữ cảnh | Không vì chúng luôn là lỗi phát âm | 3 | Connected Speech có nhiều biến thể và không phải mọi quá trình đều bắt buộc.`

**Sau bài này tôi**

- **Hiểu gì:** Rhythm, assimilation, elision và linking.
- **Làm được gì:** Nhận diện, phân loại và giải thích biến đổi âm trong lời nói liên tục.
- **Áp dụng ở đâu:** Phân tích IPA, luyện nghe, phát âm và ôn thi English Phonology.
