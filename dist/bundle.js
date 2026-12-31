(()=>{var L=[{id:"animals",labelJa:"動物",color:"#B45309",softBg:"#FEF3C7",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="2"/><circle cx="16" cy="8" r="2"/><circle cx="5" cy="13" r="1.8"/><circle cx="19" cy="13" r="1.8"/><path d="M12 12c-3 0-5 2.5-5 5 0 1.8 1.5 3 5 3s5-1.2 5-3c0-2.5-2-5-5-5z"/></svg>'},{id:"food",labelJa:"食べ物",color:"#C2410C",softBg:"#FFEDD5",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-4 0-7 3-7 7.5S8 20 12 20s7-3 7-7.5S16 5 12 5z"/><path d="M12 5c0-2 1.5-3 3-3"/></svg>'},{id:"colors",labelJa:"色・かたち",color:"#BE185D",softBg:"#FCE7F3",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="14.5" cy="9" r="1.2" fill="currentColor"/><circle cx="15.5" cy="14" r="1.2" fill="currentColor"/><circle cx="9.5" cy="15" r="1.2" fill="currentColor"/></svg>'},{id:"numbers",labelJa:"数字",color:"#1D4ED8",softBg:"#DBEAFE",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h2v10"/><path d="M6 17h6"/><path d="M14 9a2 2 0 0 1 4 0c0 2-4 4-4 8h4"/></svg>'},{id:"school",labelJa:"学校",color:"#0F766E",softBg:"#CCFBF1",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'},{id:"family",labelJa:"家族・ひと",color:"#9333EA",softBg:"#F3E8FF",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3"/><circle cx="16.5" cy="8.5" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M15 14c2.8 0 5 2 5 5"/></svg>'},{id:"body",labelJa:"体",color:"#0369A1",softBg:"#E0F2FE",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="3"/><path d="M6 12h12"/><path d="M12 9v7"/><path d="M9 21l3-5 3 5"/></svg>'},{id:"actions",labelJa:"動作",color:"#EA580C",softBg:"#FFEDD5",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="5" r="2"/><path d="M8 10l4-2 3 3 3-1"/><path d="M12 8l-2 6 4 3 1 4"/><path d="M10 14l-4 3"/></svg>'},{id:"feelings",labelJa:"気持ち・ようす",color:"#D97706",softBg:"#FEF3C7",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5 4-2.5 4-2.5"/><circle cx="9" cy="9.5" r="1" fill="currentColor"/><circle cx="15" cy="9.5" r="1" fill="currentColor"/></svg>'},{id:"nature",labelJa:"自然",color:"#15803D",softBg:"#DCFCE7",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c4 4 6 7 6 11a6 6 0 1 1-12 0c0-4 2-7 6-11z"/><path d="M12 10v10"/></svg>'},{id:"places",labelJa:"場所",color:"#4338CA",softBg:"#E0E7FF",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.6-6-11a6 6 0 1 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>'},{id:"sports",labelJa:"スポーツ・あそび",color:"#047857",softBg:"#D1FAE5",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18"/><path d="M3 12h18"/></svg>'},{id:"calendar",labelJa:"曜日・月・時間",color:"#6D28D9",softBg:"#EDE9FE",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></svg>'},{id:"everyday",labelJa:"身の回り",color:"#475569",softBg:"#F1F5F9",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>'},{id:"expressions",labelJa:"表現",color:"#0E7490",softBg:"#CFFAFE",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12c0 4.4-4 8-9 8-1.4 0-2.8-.3-4-.8L3 20l1.3-3.6C3.5 15.1 3 13.6 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"/></svg>'},{id:"alphabet",labelJa:"アルファベット",color:"#7C3AED",softBg:"#EDE9FE",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L9 5l5 14"/><path d="M6 14h6"/><circle cx="17.5" cy="15.5" r="3"/><path d="M20.5 12.5v6"/></svg>'}],le=L.reduce((o,e)=>(o[e.id]=e,o),{});var Qt=[["animal_dog","dog","いぬ","animals",3,"use","ドッグ","dog"],["animal_cat","cat","ねこ","animals",3,"use","キャット","cat"],["animal_bird","bird","とり","animals",3,"read","バード","bird"],["animal_fish","fish","さかな","animals",3,"read","フィッシュ","fish"],["animal_rabbit","rabbit","うさぎ","animals",4,"read","ラビット","rabbit"],["animal_bear","bear","くま","animals",1,"use","ベアー"],["animal_lion","lion","ライオン","animals",1,"use","ライオン"],["animal_tiger","tiger","とら","animals",2,"use","タイガー"],["animal_elephant","elephant","ぞう","animals",2,"use","エレファント"],["animal_monkey","monkey","さる","animals",2,"use","モンキー"],["animal_panda","panda","パンダ","animals",1,"use","パンダ"],["animal_koala","koala","コアラ","animals",2,"use","コアラ"],["animal_giraffe","giraffe","きりん","animals",3,"read","ジラフ"],["animal_zebra","zebra","しまうま","animals",3,"read","ジーブラ"],["animal_horse","horse","うま","animals",3,"use","ホース"],["animal_cow","cow","うし","animals",2,"use","カウ"],["animal_pig","pig","ぶた","animals",2,"use","ピッグ"],["animal_sheep","sheep","ひつじ","animals",3,"read","シープ"],["animal_goat","goat","やぎ","animals",4,"listen","ゴート"],["animal_duck","duck","あひる","animals",2,"use","ダック"],["animal_hen","hen","めんどり","animals",4,"listen","ヘン"],["animal_chick","chick","ひよこ","animals",2,"read","チック"],["animal_frog","frog","かえる","animals",2,"use","フロッグ"],["animal_turtle","turtle","かめ","animals",3,"read","タートル"],["animal_snake","snake","へび","animals",3,"read","スネイク"],["animal_mouse","mouse","ねずみ","animals",3,"read","マウス"],["animal_hamster","hamster","ハムスター","animals",2,"use","ハムスター"],["animal_fox","fox","きつね","animals",3,"read","フォックス"],["animal_wolf","wolf","おおかみ","animals",4,"read","ウルフ"],["animal_deer","deer","しか","animals",4,"read","ディアー"],["animal_squirrel","squirrel","りす","animals",5,"listen","スクワール"],["animal_bat","bat","こうもり","animals",4,"read","バット"],["animal_owl","owl","ふくろう","animals",4,"read","アウル"],["animal_penguin","penguin","ペンギン","animals",2,"use","ペンギン"],["animal_dolphin","dolphin","いるか","animals",3,"use","ドルフィン"],["animal_whale","whale","くじら","animals",4,"read","ホエール"],["animal_shark","shark","さめ","animals",4,"read","シャーク"],["animal_octopus","octopus","たこ","animals",5,"listen","オクトパス"],["animal_crab","crab","かに","animals",4,"read","クラブ"],["animal_ant","ant","あり","animals",3,"read","アント"],["animal_bee","bee","はち","animals",3,"read","ビー"],["animal_butterfly","butterfly","ちょう","animals",4,"read","バタフライ"],["animal_beetle","beetle","こうちゅう（かぶとむしなど）","animals",5,"listen","ビートル"],["animal_pet","pet","ペット","animals",3,"use","ペット"],["food_apple","apple","りんご","food",3,"use","アップル","apple"],["food_banana","banana","バナナ","food",3,"use","バナナ","banana"],["food_cake","cake","ケーキ","food",3,"read","ケイク","cake"],["food_milk","milk","ぎゅうにゅう","food",3,"read","ミルク","milk"],["food_rice","rice","ごはん","food",4,"use","ライス","rice"],["food_peach","peach","もも","food",2,"use","ピーチ"],["food_grape","grape","ぶどう","food",2,"use","グレイプ"],["food_melon","melon","メロン","food",1,"use","メロン"],["food_lemon","lemon","レモン","food",2,"use","レモン"],["food_strawberry","strawberry","いちご","food",3,"use","ストロベリー"],["food_cherry","cherry","さくらんぼ","food",3,"read","チェリー"],["food_watermelon","watermelon","すいか","food",3,"use","ウォーターメロン"],["food_pineapple","pineapple","パイナップル","food",3,"read","パイナップル"],["food_kiwi","kiwi","キウイ","food",2,"use","キウイ"],["food_mango","mango","マンゴー","food",3,"read","マンゴー"],["food_fruit","fruit","くだもの","food",4,"use","フルーツ"],["food_tomato","tomato","トマト","food",2,"use","トマト"],["food_potato","potato","じゃがいも","food",3,"use","ポテト"],["food_carrot","carrot","にんじん","food",3,"use","キャロット"],["food_onion","onion","たまねぎ","food",4,"read","オニオン"],["food_cabbage","cabbage","キャベツ","food",4,"read","キャベッジ"],["food_cucumber","cucumber","きゅうり","food",4,"listen","キューカンバー"],["food_corn","corn","とうもろこし","food",3,"read","コーン"],["food_pumpkin","pumpkin","かぼちゃ","food",4,"read","パンプキン"],["food_vegetable","vegetable","やさい","food",5,"read","ベジタブル"],["food_bread","bread","パン","food",3,"use","ブレッド"],["food_egg","egg","たまご","food",2,"use","エッグ"],["food_meat","meat","にく","food",4,"read","ミート"],["food_chicken","chicken","とりにく","food",3,"use","チキン"],["food_beef","beef","ぎゅうにく","food",5,"read","ビーフ"],["food_pork","pork","ぶたにく","food",5,"read","ポーク"],["food_cheese","cheese","チーズ","food",2,"use","チーズ"],["food_butter","butter","バター","food",3,"read","バター"],["food_soup","soup","スープ","food",3,"use","スープ"],["food_salad","salad","サラダ","food",3,"use","サラダ"],["food_pizza","pizza","ピザ","food",2,"use","ピザ"],["food_hamburger","hamburger","ハンバーガー","food",3,"use","ハンバーガー"],["food_sandwich","sandwich","サンドイッチ","food",4,"use","サンドイッチ"],["food_curry","curry","カレー","food",3,"use","カレー"],["food_noodle","noodle","めん","food",4,"read","ヌードル"],["food_sushi","sushi","すし","food",2,"use","スシ"],["food_ice_cream","ice cream","アイスクリーム","food",2,"use","アイスクリーム"],["food_cookie","cookie","クッキー","food",2,"use","クッキー"],["food_candy","candy","あめ・キャンディ","food",2,"use","キャンディ"],["food_chocolate","chocolate","チョコレート","food",3,"use","チョコレート"],["food_juice","juice","ジュース","food",2,"use","ジュース"],["food_tea","tea","おちゃ・こうちゃ","food",3,"use","ティー"],["food_coffee","coffee","コーヒー","food",4,"read","コーヒー"],["color_red","red","あか","colors",3,"use","レッド","red"],["color_blue","blue","あお","colors",3,"use","ブルー","blue"],["color_yellow","yellow","きいろ","colors",3,"use","イエロー","yellow"],["color_green","green","みどり","colors",3,"use","グリーン","green"],["color_pink","pink","ピンク","colors",3,"read","ピンク","pink"],["color_orange","orange","オレンジ色","colors",1,"use","オレンジ"],["color_purple","purple","むらさき","colors",2,"use","パープル"],["color_brown","brown","ちゃいろ","colors",2,"use","ブラウン"],["color_black","black","くろ","colors",1,"use","ブラック"],["color_white","white","しろ","colors",1,"use","ホワイト"],["color_gray","gray","はいいろ","colors",3,"read","グレイ"],["color_gold","gold","きんいろ","colors",3,"read","ゴールド"],["color_silver","silver","ぎんいろ","colors",3,"read","シルバー"],["color_navy","navy","こんいろ","colors",5,"listen","ネイビー"],["color_light_blue","light blue","みずいろ","colors",3,"use","ライト ブルー"],["color_dark_green","dark green","こいみどり","colors",4,"read","ダーク グリーン"],["color_beige","beige","ベージュ","colors",5,"listen","ベージュ"],["color_colorful","colorful","カラフルな","colors",4,"read","カラフル"],["color_bright","bright","あかるい","colors",4,"read","ブライト"],["color_dark","dark","くらい・こい","colors",4,"read","ダーク"],["color_circle","circle","まる・えん","colors",2,"use","サークル"],["color_triangle","triangle","さんかく","colors",3,"use","トライアングル"],["color_square","square","せいほうけい","colors",3,"use","スクエア"],["color_rectangle","rectangle","ちょうほうけい","colors",5,"listen","レクタングル"],["color_diamond","diamond","ひしがた・ダイヤ","colors",4,"read","ダイアモンド"],["color_oval","oval","だえん","colors",5,"listen","オーバル"],["color_cross","cross","ばつ・じゅうじ","colors",4,"read","クロス"],["color_line","line","せん","colors",4,"read","ライン"],["color_dot","dot","てん","colors",4,"read","ドット"],["color_stripe","stripe","しまもよう","colors",5,"listen","ストライプ"],["num_one","one","いち (1)","numbers",3,"use","ワン","one"],["num_two","two","に (2)","numbers",3,"use","トゥー","two"],["num_three","three","さん (3)","numbers",3,"use","スリー","three"],["num_five","five","ご (5)","numbers",3,"use","ファイブ","five"],["num_ten","ten","じゅう (10)","numbers",3,"use","テン","ten"],["num_zero","zero","ゼロ (0)","numbers",1,"use","ゼロ"],["num_four","four","よん (4)","numbers",1,"use","フォー"],["num_six","six","ろく (6)","numbers",1,"use","シックス"],["num_seven","seven","なな (7)","numbers",1,"use","セブン"],["num_eight","eight","はち (8)","numbers",2,"use","エイト"],["num_nine","nine","きゅう (9)","numbers",2,"use","ナイン"],["num_eleven","eleven","じゅういち (11)","numbers",3,"use","イレブン"],["num_twelve","twelve","じゅうに (12)","numbers",3,"use","トゥエルブ"],["num_thirteen","thirteen","じゅうさん (13)","numbers",3,"read","サーティーン"],["num_fourteen","fourteen","じゅうよん (14)","numbers",3,"read","フォーティーン"],["num_fifteen","fifteen","じゅうご (15)","numbers",3,"read","フィフティーン"],["num_sixteen","sixteen","じゅうろく (16)","numbers",3,"read","シックスティーン"],["num_seventeen","seventeen","じゅうなな (17)","numbers",3,"read","セブンティーン"],["num_eighteen","eighteen","じゅうはち (18)","numbers",3,"read","エイティーン"],["num_nineteen","nineteen","じゅうきゅう (19)","numbers",3,"read","ナインティーン"],["num_twenty","twenty","にじゅう (20)","numbers",3,"use","トゥエンティ"],["num_thirty","thirty","さんじゅう (30)","numbers",4,"read","サーティ"],["num_forty","forty","よんじゅう (40)","numbers",4,"read","フォーティ"],["num_fifty","fifty","ごじゅう (50)","numbers",4,"read","フィフティ"],["num_sixty","sixty","ろくじゅう (60)","numbers",4,"read","シックスティ"],["num_seventy","seventy","ななじゅう (70)","numbers",4,"read","セブンティ"],["num_eighty","eighty","はちじゅう (80)","numbers",4,"read","エイティ"],["num_ninety","ninety","きゅうじゅう (90)","numbers",4,"read","ナインティ"],["num_hundred","hundred","ひゃく (100)","numbers",5,"use","ハンドレッド"],["num_thousand","thousand","せん (1000)","numbers",6,"read","サウザンド"],["num_first","first","1ばんめ","numbers",5,"use","ファースト"],["num_second","second","2ばんめ","numbers",5,"use","セカンド"],["num_third","third","3ばんめ","numbers",5,"use","サード"],["num_fourth","fourth","4ばんめ","numbers",5,"read","フォース"],["num_fifth","fifth","5ばんめ","numbers",5,"read","フィフス"],["num_sixth","sixth","6ばんめ","numbers",5,"read","シックスス"],["num_seventh","seventh","7ばんめ","numbers",5,"read","セブンス"],["num_eighth","eighth","8ばんめ","numbers",5,"read","エイス"],["num_ninth","ninth","9ばんめ","numbers",5,"read","ナインス"],["num_tenth","tenth","10ばんめ","numbers",5,"read","テンス"],["num_half","half","はんぶん","numbers",5,"read","ハーフ"],["num_pair","pair","1くみ・ペア","numbers",4,"read","ペアー"],["school_pencil","pencil","えんぴつ","school",3,"use","ペンシル","pencil"],["school_eraser","eraser","けしごむ","school",3,"use","イレイサー","eraser"],["school_ruler","ruler","じょうぎ","school",4,"listen","ルーラー","ruler"],["school_notebook","notebook","ノート","school",3,"use","ノートブック","notebook"],["school_textbook","textbook","きょうかしょ","school",4,"read","テキストブック","textbook"],["school_bag","bag","かばん","school",3,"use","バッグ","bag"],["school_backpack","backpack","リュックサック","school",4,"read","バックパック","backpack"],["school_pencil_case","pencil case","ふでばこ","school",4,"use","ペンシル ケイス","pencil_case"],["school_scissors","scissors","はさみ","school",4,"listen","シザーズ","scissors"],["school_glue","glue","のり","school",4,"listen","グルー","glue"],["school_crayon","crayon","クレヨン","school",3,"use","クレヨン","crayon"],["school_pen","pen","ペン","school",3,"use","ペン","pen"],["school_book","book","ほん","school",3,"use","ブック","book"],["school_desk","desk","つくえ","school",4,"read","デスク","desk"],["school_marker","marker","マーカー・サインペン","school",3,"read","マーカー"],["school_chalk","chalk","チョーク","school",4,"listen","チョーク"],["school_blackboard","blackboard","こくばん","school",4,"read","ブラックボード"],["school_paper","paper","かみ","school",3,"use","ペイパー"],["school_tape","tape","テープ","school",3,"read","テイプ"],["school_stapler","stapler","ホッチキス","school",5,"listen","ステイプラー"],["school_compass","compass","コンパス","school",5,"listen","コンパス"],["school_dictionary","dictionary","じしょ","school",5,"read","ディクショナリー"],["school_map","map","ちず","school",4,"use","マップ"],["school_globe","globe","ちきゅうぎ","school",5,"listen","グローブ"],["school_calendar","calendar","カレンダー","calendar",4,"read","カレンダー"],["school_lunch","lunch","ちゅうしょく・ひるごはん","school",3,"use","ランチ"],["school_homework","homework","しゅくだい","school",5,"use","ホームワーク"],["school_test","test","テスト","school",4,"use","テスト"],["school_quiz","quiz","クイズ","school",3,"use","クイズ"],["school_class","class","クラス・じゅぎょう","school",4,"use","クラス"],["school_club","club","クラブ","school",5,"use","クラブ"],["school_subject","subject","きょうか","school",5,"read","サブジェクト"],["school_english","English","えいご","school",3,"use","イングリッシュ"],["school_japanese","Japanese","こくご・にほんご","school",4,"use","ジャパニーズ"],["school_math","math","さんすう","school",4,"use","マス"],["school_science","science","りか","school",4,"use","サイエンス"],["school_music","music","おんがく","school",3,"use","ミュージック"],["school_art","art","ずこう・びじゅつ","school",4,"use","アート"],["school_social_studies","social studies","しゃかい","school",5,"read","ソーシャル スタディーズ"],["school_home_economics","home economics","かていか","school",5,"listen","ホーム エコノミクス"],["school_calligraphy","calligraphy","しょしゃ・しゅうじ","school",5,"listen","カリグラフィー"],["school_recess","recess","やすみじかん","school",5,"listen","リセス"]];var Zt=[["fam_mother","mother","おかあさん","family",4,"use","マザー","mother"],["fam_father","father","おとうさん","family",4,"use","ファーザー","father"],["fam_sister","sister","あね・いもうと","family",4,"read","シスター","sister"],["fam_brother","brother","あに・おとうと","family",4,"read","ブラザー","brother"],["fam_friend","friend","ともだち","family",3,"use","フレンド","friend"],["fam_family","family","かぞく","family",3,"use","ファミリー"],["fam_mom","mom","ママ","family",1,"use","マム"],["fam_dad","dad","パパ","family",1,"use","ダッド"],["fam_grandmother","grandmother","おばあさん","family",4,"use","グランドマザー"],["fam_grandfather","grandfather","おじいさん","family",4,"use","グランドファーザー"],["fam_aunt","aunt","おば","family",5,"read","アント"],["fam_uncle","uncle","おじ","family",5,"read","アンクル"],["fam_cousin","cousin","いとこ","family",5,"read","カズン"],["fam_baby","baby","あかちゃん","family",2,"use","ベイビー"],["fam_child","child","こども","family",4,"read","チャイルド"],["fam_boy","boy","おとこのこ","family",2,"use","ボーイ"],["fam_girl","girl","おんなのこ","family",2,"use","ガール"],["fam_man","man","おとこのひと","family",3,"use","マン"],["fam_woman","woman","おんなのひと","family",3,"use","ウーマン"],["fam_people","people","ひとびと","family",5,"use","ピープル"],["fam_teacher","teacher","せんせい","family",3,"use","ティーチャー"],["fam_student","student","せいと・じどう","family",4,"use","スチューデント"],["fam_classmate","classmate","クラスメイト","family",5,"read","クラスメイト"],["fam_doctor","doctor","いしゃ","family",4,"use","ドクター"],["fam_nurse","nurse","かんごし","family",4,"read","ナース"],["fam_dentist","dentist","はいしゃ","family",5,"read","デンティスト"],["fam_vet","vet","じゅうい","family",5,"read","ベット"],["fam_chef","chef","シェフ・りょうりにん","family",4,"use","シェフ"],["fam_baker","baker","パンやさん","family",5,"read","ベイカー"],["fam_farmer","farmer","のうかのひと","family",5,"read","ファーマー"],["fam_pilot","pilot","パイロット","family",4,"use","パイロット"],["fam_driver","driver","うんてんしゅ","family",4,"read","ドライバー"],["fam_singer","singer","かしゅ","family",4,"use","シンガー"],["fam_dancer","dancer","ダンサー","family",4,"use","ダンサー"],["fam_artist","artist","げいじゅつか","family",5,"read","アーティスト"],["fam_scientist","scientist","かがくしゃ","family",6,"read","サイエンティスト"],["fam_firefighter","firefighter","しょうぼうし","family",5,"read","ファイアーファイター"],["fam_police_officer","police officer","けいさつかん","family",5,"read","ポリス オフィサー"],["fam_player","player","せんしゅ","family",5,"use","プレイヤー"],["fam_king","king","おうさま","family",3,"read","キング"],["body_eye","eye","め","body",3,"read","アイ","eye"],["body_ear","ear","みみ","body",3,"read","イアー","ear"],["body_nose","nose","はな","body",3,"read","ノーズ","nose"],["body_hand","hand","て","body",3,"use","ハンド","hand"],["body_head","head","あたま","body",3,"read","ヘッド","head"],["body_face","face","かお","body",2,"use","フェイス"],["body_hair","hair","かみのけ","body",3,"use","ヘアー"],["body_mouth","mouth","くち","body",2,"use","マウス（くち）"],["body_lip","lip","くちびる","body",4,"listen","リップ"],["body_tooth","tooth","は","body",3,"read","トゥース"],["body_tongue","tongue","した","body",5,"listen","タング"],["body_cheek","cheek","ほほ","body",4,"listen","チーク"],["body_chin","chin","あご","body",4,"listen","チン"],["body_neck","neck","くび","body",3,"read","ネック"],["body_shoulder","shoulder","かた","body",3,"use","ショルダー"],["body_arm","arm","うで","body",3,"use","アーム"],["body_elbow","elbow","ひじ","body",4,"listen","エルボー"],["body_wrist","wrist","てくび","body",5,"listen","リスト"],["body_finger","finger","ゆび","body",3,"use","フィンガー"],["body_thumb","thumb","おやゆび","body",5,"listen","サム"],["body_nail","nail","つめ","body",5,"listen","ネイル"],["body_chest","chest","むね","body",5,"read","チェスト"],["body_stomach","stomach","おなか・い","body",5,"read","スタマック"],["body_back","back","せなか","body",4,"read","バック"],["body_waist","waist","こし","body",5,"listen","ウェイスト"],["body_hip","hip","おしり","body",4,"listen","ヒップ"],["body_leg","leg","あし（全体）","body",3,"use","レッグ"],["body_knee","knee","ひざ","body",3,"use","ニー"],["body_ankle","ankle","あしくび","body",5,"listen","アンクル"],["body_foot","foot","あし（足首から下）","body",3,"use","フット"],["body_toe","toe","あしのゆび","body",3,"use","トウ"],["body_skin","skin","はだ・ひふ","body",5,"read","スキン"],["body_bone","bone","ほね","body",5,"read","ボーン"],["body_heart","heart","しんぞう・ハート","body",3,"use","ハート"],["body_muscle","muscle","きんにく","body",6,"listen","マッスル"],["body_voice","voice","こえ","body",5,"read","ボイス"],["act_run","run","はしる","actions",4,"use","ラン","run"],["act_jump","jump","とぶ","actions",3,"use","ジャンプ","jump"],["act_swim","swim","およぐ","actions",4,"read","スウィム","swim"],["act_read","read","よむ","actions",5,"use","リード","read"],["act_sing","sing","うたう","actions",4,"read","シング","sing"],["act_walk","walk","あるく","actions",2,"use","ウォーク"],["act_eat","eat","たべる","actions",2,"use","イート"],["act_drink","drink","のむ","actions",2,"use","ドリンク"],["act_sleep","sleep","ねむる","actions",2,"use","スリープ"],["act_wake","wake","めざめる","actions",4,"use","ウェイク"],["act_wash","wash","あらう","actions",3,"use","ウォッシュ"],["act_brush","brush","みがく","actions",4,"use","ブラッシュ"],["act_cook","cook","りょうりする","actions",4,"use","クック"],["act_clean","clean","そうじする","actions",4,"use","クリーン"],["act_study","study","べんきょうする","actions",4,"use","スタディ"],["act_write","write","かく","actions",4,"use","ライト"],["act_draw","draw","えをかく","actions",3,"use","ドロー"],["act_paint","paint","えのぐでぬる","actions",4,"read","ペイント"],["act_listen","listen","きく","actions",3,"use","リスン"],["act_speak","speak","はなす","actions",4,"use","スピーク"],["act_talk","talk","おしゃべりする","actions",4,"use","トーク"],["act_say","say","いう","actions",4,"use","セイ"],["act_ask","ask","たずねる","actions",5,"read","アスク"],["act_answer","answer","こたえる","actions",5,"read","アンサー"],["act_look","look","みる（目を向ける）","actions",3,"use","ルック"],["act_see","see","みる・あう","actions",3,"use","シー"],["act_watch","watch","みる（じっくり）","actions",4,"use","ウォッチ"],["act_hear","hear","きこえる","actions",5,"read","ヒアー"],["act_smell","smell","においをかぐ","actions",5,"listen","スメル"],["act_taste","taste","あじわう","actions",5,"listen","テイスト"],["act_touch","touch","さわる","actions",3,"use","タッチ"],["act_open","open","あける","actions",2,"use","オープン"],["act_close","close","しめる","actions",2,"use","クローズ"],["act_push","push","おす","actions",3,"read","プッシュ"],["act_pull","pull","ひく","actions",3,"read","プル"],["act_cut","cut","きる","actions",3,"use","カット"],["act_make","make","つくる","actions",4,"use","メイク"],["act_build","build","たてる・くみたてる","actions",5,"read","ビルド"],["act_play","play","あそぶ・えんそうする","actions",2,"use","プレイ"],["act_dance","dance","おどる","actions",2,"use","ダンス"],["act_laugh","laugh","わらう（声を立てて）","actions",5,"read","ラフ"],["act_cry","cry","なく","actions",3,"read","クライ"],["act_smile","smile","ほほえむ","actions",3,"use","スマイル"],["act_help","help","たすける・てつだう","actions",4,"use","ヘルプ"],["act_give","give","あげる","actions",5,"use","ギブ"],["act_take","take","とる・もっていく","actions",5,"use","テイク"],["act_buy","buy","かう","actions",5,"use","バイ"],["act_carry","carry","はこぶ","actions",5,"read","キャリー"],["act_throw","throw","なげる","actions",4,"read","スロウ"],["act_catch","catch","つかまえる","actions",4,"read","キャッチ"],["feel_happy","happy","うれしい","feelings",3,"use","ハッピー","happy"],["feel_sad","sad","かなしい","feelings",3,"read","サッド","sad"],["feel_hungry","hungry","おなかがすいた","feelings",3,"use","ハングリー","hungry"],["feel_sleepy","sleepy","ねむい","feelings",4,"read","スリーピー","sleepy"],["feel_angry","angry","おこった","feelings",4,"listen","アングリー","angry"],["feel_tired","tired","つかれた","feelings",3,"use","タイアード"],["feel_thirsty","thirsty","のどがかわいた","feelings",4,"use","サースティ"],["feel_excited","excited","わくわくした","feelings",4,"use","エキサイテッド"],["feel_scared","scared","こわい","feelings",4,"read","スケアード"],["feel_surprised","surprised","おどろいた","feelings",5,"read","サプライズド"],["feel_bored","bored","たいくつな","feelings",5,"listen","ボード"],["feel_nervous","nervous","きんちょうした","feelings",5,"read","ナーバス"],["feel_proud","proud","ほこらしい","feelings",6,"read","プラウド"],["feel_shy","shy","はずかしがりの","feelings",4,"read","シャイ"],["feel_glad","glad","うれしい・よかった","feelings",5,"read","グラッド"],["feel_fine","fine","げんきな","feelings",3,"use","ファイン"],["feel_sick","sick","びょうきの","feelings",4,"read","シック"],["feel_healthy","healthy","けんこうな","feelings",5,"read","ヘルシー"],["feel_brave","brave","ゆうかんな","feelings",6,"read","ブレイブ"],["feel_kind","kind","しんせつな","feelings",4,"use","カインド"],["feel_gentle","gentle","やさしい","feelings",5,"read","ジェントル"],["feel_funny","funny","おもしろい","feelings",4,"use","ファニー"],["feel_cute","cute","かわいい","feelings",2,"use","キュート"],["feel_cool","cool","かっこいい・すずしい","feelings",3,"use","クール"],["feel_nice","nice","すてきな","feelings",3,"use","ナイス"],["feel_good","good","よい","feelings",2,"use","グッド"],["feel_bad","bad","わるい","feelings",3,"use","バッド"],["feel_great","great","すばらしい","feelings",3,"use","グレイト"],["feel_wonderful","wonderful","とてもすてきな","feelings",5,"read","ワンダフル"],["feel_fun","fun","たのしい","feelings",3,"use","ファン"],["feel_busy","busy","いそがしい","feelings",5,"read","ビジー"],["feel_free","free","ひまな・じゆうな","feelings",5,"read","フリー"],["feel_fast","fast","はやい","feelings",3,"use","ファスト"],["feel_slow","slow","おそい","feelings",3,"use","スロウ"],["feel_big","big","おおきい","feelings",1,"use","ビッグ"],["feel_small","small","ちいさい","feelings",1,"use","スモール"],["feel_tall","tall","せがたかい","feelings",3,"use","トール"],["feel_short","short","みじかい・ひくい","feelings",3,"use","ショート"],["feel_long","long","ながい","feelings",3,"use","ロング"],["feel_new","new","あたらしい","feelings",3,"use","ニュー"],["feel_old","old","ふるい・としをとった","feelings",3,"use","オールド"],["feel_strong","strong","つよい","feelings",4,"use","ストロング"],["nat_sun","sun","たいよう","nature",3,"use","サン","sun"],["nat_rain","rain","あめ","nature",3,"read","レイン","rain"],["nat_tree","tree","き","nature",3,"read","トゥリー","tree"],["nat_flower","flower","はな","nature",4,"use","フラワー","flower"],["nat_cloud","cloud","くも","nature",3,"listen","クラウド","cloud"],["nat_sky","sky","そら","nature",2,"use","スカイ"],["nat_moon","moon","つき","nature",2,"use","ムーン"],["nat_star","star","ほし","nature",1,"use","スター"],["nat_wind","wind","かぜ","nature",3,"read","ウィンド"],["nat_snow","snow","ゆき","nature",2,"use","スノウ"],["nat_storm","storm","あらし","nature",5,"read","ストーム"],["nat_thunder","thunder","かみなり","nature",5,"listen","サンダー"],["nat_rainbow","rainbow","にじ","nature",2,"use","レインボウ"],["nat_fog","fog","きり","nature",5,"listen","フォッグ"],["nat_ice","ice","こおり","nature",3,"use","アイス"],["nat_fire","fire","ひ","nature",3,"read","ファイアー"],["nat_water","water","みず","nature",2,"use","ウォーター"],["nat_river","river","かわ","nature",3,"use","リバー"],["nat_sea","sea","うみ","nature",3,"use","シー"],["nat_ocean","ocean","おおきなうみ","nature",5,"read","オーシャン"],["nat_lake","lake","みずうみ","nature",4,"read","レイク"],["nat_pond","pond","いけ","nature",5,"read","ポンド"],["nat_mountain","mountain","やま","nature",3,"use","マウンテン"],["nat_hill","hill","おか","nature",4,"read","ヒル"],["nat_forest","forest","もり","nature",4,"read","フォレスト"],["nat_island","island","しま","nature",5,"read","アイランド"],["nat_beach","beach","はまべ・ビーチ","nature",4,"use","ビーチ"],["nat_sand","sand","すな","nature",4,"read","サンド"],["nat_rock","rock","いわ","nature",4,"read","ロック"],["nat_stone","stone","いし","nature",4,"read","ストーン"],["nat_grass","grass","くさ","nature",4,"read","グラス"],["nat_leaf","leaf","はっぱ","nature",4,"read","リーフ"],["nat_seed","seed","たね","nature",5,"read","シード"],["nat_earth","earth","ちきゅう","nature",5,"use","アース"],["nat_air","air","くうき","nature",5,"read","エアー"],["nat_wave","wave","なみ","nature",5,"read","ウェイブ"],["nat_sunny","sunny","はれの","nature",3,"use","サニー"],["nat_rainy","rainy","あめの","nature",3,"use","レイニー"],["nat_cloudy","cloudy","くもりの","nature",3,"use","クラウディ"],["nat_snowy","snowy","ゆきの","nature",3,"use","スノウィ"],["nat_windy","windy","かぜのつよい","nature",4,"use","ウィンディ"],["nat_weather","weather","てんき","nature",4,"use","ウェザー"]];var Yt=[["plc_school","school","がっこう","places",4,"use","スクール","school"],["plc_park","park","こうえん","places",4,"use","パーク","park"],["plc_home","home","いえ","places",4,"use","ホーム","home"],["plc_library","library","としょかん","places",5,"read","ライブラリー","library"],["plc_station","station","えき","places",5,"read","ステイション","station"],["plc_house","house","いえ・たてもの","places",2,"use","ハウス"],["plc_room","room","へや","places",3,"use","ルーム"],["plc_kitchen","kitchen","だいどころ","places",4,"use","キッチン"],["plc_bedroom","bedroom","しんしつ","places",4,"read","ベッドルーム"],["plc_bathroom","bathroom","おふろ・トイレ","places",4,"read","バスルーム"],["plc_garden","garden","にわ","places",4,"read","ガーデン"],["plc_classroom","classroom","きょうしつ","places",4,"use","クラスルーム"],["plc_gym","gym","たいいくかん","places",4,"use","ジム"],["plc_pool","pool","プール","places",2,"use","プール"],["plc_playground","playground","こうてい・あそびば","places",5,"read","プレイグラウンド"],["plc_hospital","hospital","びょういん","places",4,"use","ホスピタル"],["plc_post_office","post office","ゆうびんきょく","places",5,"read","ポスト オフィス"],["plc_police_station","police station","けいさつしょ","places",5,"read","ポリス ステイション"],["plc_fire_station","fire station","しょうぼうしょ","places",5,"read","ファイアー ステイション"],["plc_bank","bank","ぎんこう","places",5,"read","バンク"],["plc_store","store","みせ","places",4,"use","ストアー"],["plc_shop","shop","ショップ・おみせ","places",3,"use","ショップ"],["plc_supermarket","supermarket","スーパー","places",4,"use","スーパーマーケット"],["plc_bakery","bakery","パンや","places",5,"read","ベイカリー"],["plc_restaurant","restaurant","レストラン","places",4,"use","レストラン"],["plc_cafe","cafe","カフェ","places",4,"use","カフェ"],["plc_bookstore","bookstore","ほんや","places",5,"read","ブックストアー"],["plc_museum","museum","はくぶつかん","places",5,"read","ミュージアム"],["plc_zoo","zoo","どうぶつえん","places",2,"use","ズー"],["plc_aquarium","aquarium","すいぞくかん","places",5,"read","アクアリウム"],["plc_theater","theater","げきじょう・えいがかん","places",5,"read","シアター"],["plc_airport","airport","くうこう","places",5,"read","エアポート"],["plc_bridge","bridge","はし","places",5,"read","ブリッジ"],["plc_street","street","とおり・みち","places",5,"read","ストリート"],["plc_road","road","どうろ","places",4,"read","ロード"],["plc_city","city","とし・まち","places",5,"use","シティ"],["plc_town","town","まち","places",4,"use","タウン"],["plc_village","village","むら","places",5,"read","ビレッジ"],["plc_country","country","くに","places",5,"use","カントリー"],["plc_world","world","せかい","places",5,"use","ワールド"],["plc_japan","Japan","にほん","places",3,"use","ジャパン"],["plc_temple","temple","おてら","places",5,"read","テンプル"],["spt_soccer","soccer","サッカー","sports",3,"use","サッカー","soccer"],["spt_baseball","baseball","やきゅう","sports",4,"use","ベイスボール","baseball"],["spt_basketball","basketball","バスケ","sports",5,"read","バスケットボール","basketball"],["spt_tennis","tennis","テニス","sports",4,"read","テニス","tennis"],["spt_swimming","swimming","すいえい","sports",3,"use","スウィミング","swimming"],["spt_running","running","かけっこ・ランニング","sports",3,"use","ランニング","running"],["spt_dodgeball","dodgeball","ドッジボール","sports",3,"use","ドッジボール","dodgeball"],["spt_badminton","badminton","バドミントン","sports",4,"read","バドミントン","badminton"],["spt_volleyball","volleyball","バレーボール","sports",5,"read","バレーボール","volleyball"],["spt_jump_rope","jump rope","なわとび","sports",3,"use","ジャンプ ロープ","jump_rope"],["spt_ski","ski","スキー","sports",5,"listen","スキー","ski"],["spt_skating","skating","スケート","sports",4,"read","スケイティング"],["spt_snowboard","snowboard","スノーボード","sports",5,"listen","スノーボード"],["spt_judo","judo","じゅうどう","sports",4,"use","ジュウドウ"],["spt_kendo","kendo","けんどう","sports",4,"use","ケンドウ"],["spt_karate","karate","からて","sports",4,"use","カラテ"],["spt_sumo","sumo","すもう","sports",4,"use","スモウ"],["spt_table_tennis","table tennis","たっきゅう","sports",4,"use","テイブル テニス"],["spt_golf","golf","ゴルフ","sports",4,"read","ゴルフ"],["spt_rugby","rugby","ラグビー","sports",5,"read","ラグビー"],["spt_hockey","hockey","ホッケー","sports",5,"listen","ホッケー"],["spt_cycling","cycling","サイクリング","sports",5,"read","サイクリング"],["spt_hiking","hiking","ハイキング","sports",5,"read","ハイキング"],["spt_fishing","fishing","つり（あそび）","sports",4,"read","フィッシング"],["spt_camping","camping","キャンプ","sports",4,"use","キャンピング"],["spt_bowling","bowling","ボウリング","sports",4,"read","ボウリング"],["spt_relay","relay","リレー","sports",4,"use","リレイ"],["spt_tag","tag","おにごっこ","sports",3,"use","タッグ"],["spt_chess","chess","チェス","sports",5,"read","チェス"],["spt_shogi","shogi","しょうぎ","sports",4,"use","ショウギ"],["spt_origami","origami","おりがみ","sports",3,"use","オリガミ"],["spt_piano","piano","ピアノ","school",2,"use","ピアノ"],["spt_guitar","guitar","ギター","school",3,"use","ギター"],["spt_drum","drum","たいこ・ドラム","school",3,"use","ドラム"],["spt_violin","violin","バイオリン","school",4,"read","バイオリン"],["spt_ball","ball","ボール","sports",1,"use","ボール"],["spt_team","team","チーム","sports",4,"use","チーム"],["spt_game","game","ゲーム・しあい","sports",3,"use","ゲイム"],["cal_sunday","Sunday","にちようび","calendar",4,"use","サンデイ","sunday"],["cal_monday","Monday","げつようび","calendar",4,"read","マンデイ","monday"],["cal_friday","Friday","きんようび","calendar",4,"read","フライデイ","friday"],["cal_january","January","1がつ","calendar",5,"listen","ジャニュアリー","january"],["cal_april","April","4がつ","calendar",5,"read","エイプリル","april"],["cal_tuesday","Tuesday","かようび","calendar",4,"read","チューズデイ"],["cal_wednesday","Wednesday","すいようび","calendar",4,"read","ウェンズデイ"],["cal_thursday","Thursday","もくようび","calendar",4,"read","サーズデイ"],["cal_saturday","Saturday","どようび","calendar",4,"use","サタデイ"],["cal_february","February","2がつ","calendar",5,"listen","フェブラリー"],["cal_march","March","3がつ","calendar",5,"read","マーチ"],["cal_may","May","5がつ","calendar",5,"use","メイ"],["cal_june","June","6がつ","calendar",5,"read","ジューン"],["cal_july","July","7がつ","calendar",5,"read","ジュライ"],["cal_august","August","8がつ","calendar",5,"read","オーガスト"],["cal_september","September","9がつ","calendar",5,"listen","セプテンバー"],["cal_october","October","10がつ","calendar",5,"read","オクトーバー"],["cal_november","November","11がつ","calendar",5,"listen","ノベンバー"],["cal_december","December","12がつ","calendar",5,"read","ディセンバー"],["cal_spring","spring","はる","calendar",3,"use","スプリング"],["cal_summer","summer","なつ","calendar",3,"use","サマー"],["cal_autumn","autumn","あき（イギリス）","calendar",5,"read","オータム"],["cal_fall","fall","あき（アメリカ）","calendar",3,"use","フォール"],["cal_winter","winter","ふゆ","calendar",3,"use","ウィンター"],["cal_season","season","きせつ","calendar",4,"use","シーズン"],["cal_morning","morning","あさ","calendar",3,"use","モーニング"],["cal_afternoon","afternoon","ごご","calendar",4,"use","アフタヌーン"],["cal_evening","evening","ゆうがた","calendar",4,"read","イブニング"],["cal_night","night","よる","calendar",3,"use","ナイト"],["cal_noon","noon","しょうご・ひる","calendar",5,"read","ヌーン"],["cal_today","today","きょう","calendar",3,"use","トゥデイ"],["cal_tomorrow","tomorrow","あした","calendar",4,"use","トゥモロウ"],["cal_yesterday","yesterday","きのう","calendar",5,"use","イエスタデイ"],["cal_day","day","ひ・1にち","calendar",3,"use","デイ"],["cal_week","week","しゅう","calendar",4,"use","ウィーク"],["cal_month","month","つき・1かげつ","calendar",5,"read","マンス"],["cal_year","year","とし・1ねん","calendar",5,"use","イアー"],["cal_time","time","じかん","calendar",4,"use","タイム"],["cal_hour","hour","1じかん","calendar",5,"read","アワー"],["cal_minute","minute","ふん","calendar",5,"read","ミニット"],["cal_birthday","birthday","たんじょうび","calendar",3,"use","バースデイ"],["cal_holiday","holiday","きゅうじつ","calendar",5,"read","ホリデイ"],["ev_clock","clock","とけい","everyday",4,"read","クロック","clock"],["ev_chair","chair","いす","everyday",4,"read","チェアー","chair"],["ev_bed","bed","ベッド","everyday",4,"use","ベッド","bed"],["ev_cup","cup","コップ","everyday",3,"use","カップ","cup"],["ev_umbrella","umbrella","かさ","everyday",4,"read","アンブレラ","umbrella"],["ev_table","table","テーブル","everyday",3,"use","テイブル"],["ev_sofa","sofa","ソファ","everyday",3,"read","ソファ"],["ev_lamp","lamp","ランプ・でんき","everyday",4,"read","ランプ"],["ev_mirror","mirror","かがみ","everyday",4,"read","ミラー"],["ev_towel","towel","タオル","everyday",3,"use","タオル"],["ev_soap","soap","せっけん","everyday",4,"read","ソープ"],["ev_toothbrush","toothbrush","はぶらし","everyday",4,"read","トゥースブラッシュ"],["ev_pillow","pillow","まくら","everyday",4,"listen","ピロウ"],["ev_blanket","blanket","もうふ","everyday",5,"listen","ブランケット"],["ev_window","window","まど","everyday",3,"use","ウィンドウ"],["ev_door","door","ドア","everyday",2,"use","ドアー"],["ev_key","key","かぎ","everyday",3,"use","キー"],["ev_box","box","はこ","everyday",2,"use","ボックス"],["ev_bottle","bottle","ボトル・びん","everyday",4,"read","ボトル"],["ev_plate","plate","おさら","everyday",4,"read","プレイト"],["ev_bowl","bowl","おわん・ボウル","everyday",4,"read","ボウル"],["ev_spoon","spoon","スプーン","everyday",2,"use","スプーン"],["ev_fork","fork","フォーク","everyday",2,"use","フォーク"],["ev_knife","knife","ナイフ","everyday",4,"read","ナイフ"],["ev_chopsticks","chopsticks","おはし","everyday",5,"read","チョップスティックス"],["ev_glass","glass","グラス・ガラス","everyday",4,"read","グラス"],["ev_phone","phone","でんわ","everyday",3,"use","フォン"],["ev_camera","camera","カメラ","everyday",3,"use","カメラ"],["ev_computer","computer","パソコン","everyday",4,"use","コンピューター"],["ev_television","television","テレビ","everyday",4,"read","テレビジョン"],["ev_wristwatch","wristwatch","うでどけい","everyday",5,"listen","リストウォッチ"],["ev_glasses","glasses","めがね","everyday",4,"use","グラシズ"],["ev_hat","hat","ぼうし（つばあり）","everyday",2,"use","ハット"],["ev_cap","cap","キャップ・ぼうし","everyday",2,"use","キャップ"],["ev_shirt","shirt","シャツ","everyday",3,"use","シャツ"],["ev_pants","pants","ズボン","everyday",3,"use","パンツ"],["ev_shoes","shoes","くつ","everyday",3,"use","シューズ"],["ev_socks","socks","くつした","everyday",3,"use","ソックス"],["ev_coat","coat","コート","everyday",4,"read","コート"],["ev_dress","dress","ドレス・ワンピース","everyday",3,"read","ドレス"],["ev_car","car","くるま","everyday",1,"use","カー"],["ev_bus","bus","バス","everyday",1,"use","バス"],["ev_train","train","でんしゃ","everyday",2,"use","トレイン"],["ev_bike","bike","じてんしゃ","everyday",2,"use","バイク"],["exp_hello","hello","こんにちは","expressions",3,"use","ハロー","hello"],["exp_thank_you","thank you","ありがとう","expressions",3,"use","サンキュー","thank_you"],["exp_sorry","sorry","ごめんなさい","expressions",3,"use","ソーリー","sorry"],["exp_good_morning","good morning","おはよう","expressions",3,"use","グッドモーニング","good_morning"],["exp_goodbye","goodbye","さようなら","expressions",3,"use","グッバイ","goodbye"],["exp_hi","hi","やあ・こんにちは","expressions",1,"use","ハイ"],["exp_bye","bye","バイバイ","expressions",1,"use","バイ"],["exp_good_afternoon","good afternoon","こんにちは（ごご）","expressions",3,"use","グッド アフタヌーン"],["exp_good_evening","good evening","こんばんは","expressions",3,"use","グッド イブニング"],["exp_good_night","good night","おやすみなさい","expressions",2,"use","グッド ナイト"],["exp_please","please","おねがいします","expressions",3,"use","プリーズ"],["exp_excuse_me","excuse me","すみません","expressions",4,"use","エクスキューズ ミー"],["exp_welcome","welcome","ようこそ","expressions",4,"use","ウェルカム"],["exp_yes","yes","はい","expressions",1,"use","イエス"],["exp_no","no","いいえ","expressions",1,"use","ノウ"],["exp_okay","okay","オッケー・いいよ","expressions",2,"use","オッケー"],["exp_sure","sure","もちろん","expressions",4,"use","シュアー"],["exp_see_you","see you","またね","expressions",3,"use","シー ユー"],["exp_nice_to_meet_you","nice to meet you","はじめまして","expressions",3,"use","ナイス トゥ ミート ユー"],["exp_how_are_you","how are you","げんきですか","expressions",3,"use","ハウ アー ユー"],["exp_what","what","なに","expressions",4,"use","ワット"],["exp_who","who","だれ","expressions",4,"use","フー"],["exp_where","where","どこ","expressions",4,"use","ウェアー"],["exp_when","when","いつ","expressions",5,"use","ウェン"],["exp_why","why","なぜ","expressions",5,"use","ワイ"],["exp_how","how","どのように","expressions",4,"use","ハウ"],["exp_which","which","どちら","expressions",5,"read","ウィッチ"],["exp_here","here","ここ","expressions",4,"use","ヒアー"],["exp_there","there","そこ・あそこ","expressions",4,"use","ゼアー"],["exp_now","now","いま","expressions",4,"use","ナウ"],["exp_always","always","いつも","expressions",5,"use","オールウェイズ"],["exp_sometimes","sometimes","ときどき","expressions",5,"use","サムタイムズ"],["exp_never","never","けっして〜ない","expressions",6,"read","ネバー"],["exp_very","very","とても","expressions",4,"use","ベリー"],["exp_too","too","〜もまた","expressions",4,"use","トゥー"],["exp_and","and","そして・〜と","expressions",3,"use","アンド"],["exp_but","but","しかし・でも","expressions",5,"use","バット"],["exp_because","because","なぜなら","expressions",6,"read","ビコーズ"]];var Xt=[["expr_i_am","I am","わたしは〜です","expressions",3,"use","アイ アム","hello"],["expr_name","name","なまえ","expressions",3,"use","ネイム","card"],["food_kiwi_fruit","kiwi fruit","キウイフルーツ","food",3,"listen","キウイ フルーツ","kiwi_fruit"],["food_steak","steak","ステーキ","food",3,"listen","ステイク","steak"],["food_curry_and_rice","curry and rice","カレーライス","food",3,"use","カリー アンド ライス","curry_and_rice"],["food_donut","donut","ドーナツ","food",3,"use","ドウナット","donut"],["everyday_card","card","カード","everyday",3,"use","カード","card"],["everyday_present","present","プレゼント","everyday",3,"use","プレゼント","present"],["body_tail","tail","しっぽ","body",3,"read","テイル","dog"],["body_body","body","からだ","body",3,"read","ボディ","boy"],["animal_gorilla","gorilla","ゴリラ","animals",3,"listen","ゴリラ","gorilla"],["story_momotaro","Momotaro","ももたろう","family",3,"listen","モモタロウ","momotaro"],["animal_pheasant","pheasant","きじ","animals",3,"listen","フェザント","pheasant"],["story_demon","demon","おに","family",3,"listen","ディーモン","demon"],["story_princess","princess","おひめさま","family",3,"listen","プリンセス","princess"],["story_prince","prince","おうじさま","family",3,"listen","プリンス","prince"],["alpha_upper_a","A","大文字の A","alphabet",3,"read","エイ","alpha_upper_a"],["alpha_upper_b","B","大文字の B","alphabet",3,"read","ビー","alpha_upper_b"],["alpha_upper_c","C","大文字の C","alphabet",3,"read","シー","alpha_upper_c"],["alpha_upper_d","D","大文字の D","alphabet",3,"read","ディー","alpha_upper_d"],["alpha_upper_e","E","大文字の E","alphabet",3,"read","イー","alpha_upper_e"],["alpha_upper_f","F","大文字の F","alphabet",3,"read","エフ","alpha_upper_f"],["alpha_upper_g","G","大文字の G","alphabet",3,"read","ジー","alpha_upper_g"],["alpha_upper_h","H","大文字の H","alphabet",3,"read","エイチ","alpha_upper_h"],["alpha_upper_i","I","大文字の I","alphabet",3,"read","アイ","alpha_upper_i"],["alpha_upper_j","J","大文字の J","alphabet",3,"read","ジェイ","alpha_upper_j"],["alpha_upper_k","K","大文字の K","alphabet",3,"read","ケイ","alpha_upper_k"],["alpha_upper_l","L","大文字の L","alphabet",3,"read","エル","alpha_upper_l"],["alpha_upper_m","M","大文字の M","alphabet",3,"read","エム","alpha_upper_m"],["alpha_upper_n","N","大文字の N","alphabet",3,"read","エヌ","alpha_upper_n"],["alpha_upper_o","O","大文字の O","alphabet",3,"read","オウ","alpha_upper_o"],["alpha_upper_p","P","大文字の P","alphabet",3,"read","ピー","alpha_upper_p"],["alpha_upper_q","Q","大文字の Q","alphabet",3,"read","キュー","alpha_upper_q"],["alpha_upper_r","R","大文字の R","alphabet",3,"read","アール","alpha_upper_r"],["alpha_upper_s","S","大文字の S","alphabet",3,"read","エス","alpha_upper_s"],["alpha_upper_t","T","大文字の T","alphabet",3,"read","ティー","alpha_upper_t"],["alpha_upper_u","U","大文字の U","alphabet",3,"read","ユー","alpha_upper_u"],["alpha_upper_v","V","大文字の V","alphabet",3,"read","ヴイ","alpha_upper_v"],["alpha_upper_w","W","大文字の W","alphabet",3,"read","ダブリュー","alpha_upper_w"],["alpha_upper_x","X","大文字の X","alphabet",3,"read","エックス","alpha_upper_x"],["alpha_upper_y","Y","大文字の Y","alphabet",3,"read","ワイ","alpha_upper_y"],["alpha_upper_z","Z","大文字の Z","alphabet",3,"read","ズィー","alpha_upper_z"],["place_america","America","アメリカ","places",4,"read","アメリカ","america"],["place_australia","Australia","オーストラリア","places",4,"read","オーストラリア","australia"],["place_brazil","Brazil","ブラジル","places",4,"read","ブラジル","brazil"],["place_china","China","ちゅうごく","places",4,"read","チャイナ","china"],["place_korea","Korea","かんこく","places",4,"read","コリア","korea"],["place_russia","Russia","ロシア","places",4,"read","ラッシャ","russia"],["place_india","India","インド","places",4,"read","インディア","india"],["place_france","France","フランス","places",4,"read","フランス","france"],["expr_konnichiwa","Konnichiwa","こんにちは（日本）","expressions",4,"use","コンニチワ","japan"],["expr_nihao","Nihao","ニーハオ（中国）","expressions",4,"use","ニーハオ","china"],["expr_bonjour","Bonjour","ボンジュール（フランス）","expressions",4,"use","ボンジュール","france"],["expr_namaste","Namaste","ナマステ（インド）","expressions",4,"use","ナマステ","india"],["expr_sawasdee","Sawasdee","サワディー（タイ）","expressions",4,"use","サワディー","thailand"],["action_play_tag","play tag","おにごっこをする","actions",4,"use","プレイ タグ","run"],["action_play_cards","play cards","トランプをする","actions",4,"use","プレイ カーズ","card"],["action_play_dodgeball","play dodgeball","ドッジボールをする","sports",4,"use","プレイ ドッジボール","dodgeball"],["cal_one_oclock","one o'clock","1じ","calendar",4,"use","ワン オクロック","one_oclock"],["cal_two_oclock","two o'clock","2じ","calendar",4,"use","トゥー オクロック","two_oclock"],["cal_three_oclock","three o'clock","3じ","calendar",4,"use","スリー オクロック","three_oclock"],["cal_four_oclock","four o'clock","4じ","calendar",4,"use","フォー オクロック","four_oclock"],["cal_five_oclock","five o'clock","5じ","calendar",4,"use","ファイブ オクロック","five_oclock"],["cal_six_oclock","six o'clock","6じ","calendar",4,"use","シックス オクロック","six_oclock"],["cal_seven_oclock","seven o'clock","7じ","calendar",4,"use","セブン オクロック","seven_oclock"],["cal_eight_oclock","eight o'clock","8じ","calendar",4,"use","エイト オクロック","eight_oclock"],["cal_nine_oclock","nine o'clock","9じ","calendar",4,"use","ナイン オクロック","nine_oclock"],["cal_ten_oclock","ten o'clock","10じ","calendar",4,"use","テン オクロック","ten_oclock"],["cal_eleven_oclock","eleven o'clock","11じ","calendar",4,"use","イレブン オクロック","eleven_oclock"],["cal_twelve_oclock","twelve o'clock","12じ","calendar",4,"use","トゥエルブ オクロック","twelve_oclock"],["cal_am","AM","ごぜん","calendar",4,"read","エイエム","am"],["cal_pm","PM","ごご","calendar",4,"read","ピーエム","pm"],["cal_breakfast_time","breakfast time","あさごはんの時間","calendar",4,"use","ブレックファスト タイム","bread"],["cal_lunch_time","lunch time","ひるごはんの時間","calendar",4,"use","ランチ タイム","lunch"],["cal_snack_time","snack time","おやつの時間","calendar",4,"use","スナック タイム","cake"],["cal_dinner_time","dinner time","ばんごはんの時間","calendar",4,"use","ディナー タイム","curry_and_rice"],["cal_bath_time","bath time","おふろの時間","calendar",4,"use","バス タイム","bathroom"],["cal_bed_time","bedtime","ねる時間","calendar",4,"use","ベッド タイム","bed"],["cal_wake_up_time","wake-up time","おきる時間","calendar",4,"use","ウェイク アップ タイム","morning"],["school_red_pencil","red pencil","あかえんぴつ","school",4,"use","レッド ペンシル","pencil"],["school_magnet","magnet","じしゃく","school",4,"read","マグネット","magnet"],["school_staples","staples","ホッチキスのしん","school",4,"read","ステイプルズ","staples"],["alpha_lower_a","a","小文字の a","alphabet",4,"read","エイ","alpha_lower_a"],["alpha_lower_b","b","小文字の b","alphabet",4,"read","ビー","alpha_lower_b"],["alpha_lower_c","c","小文字の c","alphabet",4,"read","シー","alpha_lower_c"],["alpha_lower_d","d","小文字の d","alphabet",4,"read","ディー","alpha_lower_d"],["alpha_lower_e","e","小文字の e","alphabet",4,"read","イー","alpha_lower_e"],["alpha_lower_f","f","小文字の f","alphabet",4,"read","エフ","alpha_lower_f"],["alpha_lower_g","g","小文字の g","alphabet",4,"read","ジー","alpha_lower_g"],["alpha_lower_h","h","小文字の h","alphabet",4,"read","エイチ","alpha_lower_h"],["alpha_lower_i","i","小文字の i","alphabet",4,"read","アイ","alpha_lower_i"],["alpha_lower_j","j","小文字の j","alphabet",4,"read","ジェイ","alpha_lower_j"],["alpha_lower_k","k","小文字の k","alphabet",4,"read","ケイ","alpha_lower_k"],["alpha_lower_l","l","小文字の l","alphabet",4,"read","エル","alpha_lower_l"],["alpha_lower_m","m","小文字の m","alphabet",4,"read","エム","alpha_lower_m"],["alpha_lower_n","n","小文字の n","alphabet",4,"read","エヌ","alpha_lower_n"],["alpha_lower_o","o","小文字の o","alphabet",4,"read","オウ","alpha_lower_o"],["alpha_lower_p","p","小文字の p","alphabet",4,"read","ピー","alpha_lower_p"],["alpha_lower_q","q","小文字の q","alphabet",4,"read","キュー","alpha_lower_q"],["alpha_lower_r","r","小文字の r","alphabet",4,"read","アール","alpha_lower_r"],["alpha_lower_s","s","小文字の s","alphabet",4,"read","エス","alpha_lower_s"],["alpha_lower_t","t","小文字の t","alphabet",4,"read","ティー","alpha_lower_t"],["alpha_lower_u","u","小文字の u","alphabet",4,"read","ユー","alpha_lower_u"],["alpha_lower_v","v","小文字の v","alphabet",4,"read","ヴイ","alpha_lower_v"],["alpha_lower_w","w","小文字の w","alphabet",4,"read","ダブリュー","alpha_lower_w"],["alpha_lower_x","x","小文字の x","alphabet",4,"read","エックス","alpha_lower_x"],["alpha_lower_y","y","小文字の y","alphabet",4,"read","ワイ","alpha_lower_y"],["alpha_lower_z","z","小文字の z","alphabet",4,"read","ズィー","alpha_lower_z"],["food_green_pepper","green pepper","ピーマン","food",4,"read","グリーン ペッパー","green_pepper"],["food_mushroom","mushroom","きのこ","food",4,"read","マッシュルーム","mushroom"],["food_ham","ham","ハム","food",4,"read","ハム","ham"],["food_sausage","sausage","ソーセージ","food",4,"read","ソーセージ","sausage"],["food_tuna","tuna","ツナ・まぐろ","food",4,"read","ツナ","fish"],["food_bacon","bacon","ベーコン","food",4,"read","ベイコン","bacon"],["school_music_room","music room","おんがくしつ","school",4,"use","ミュージック ルーム","music"],["school_arts_and_crafts_room","arts and crafts room","ずこうしつ","school",4,"use","アーツ アンド クラフツ ルーム","art"],["school_science_room","science room","りかしつ","school",4,"use","サイエンス ルーム","science"],["school_computer_room","computer room","コンピュータ室","school",4,"use","コンピュータ ルーム","computer"],["school_teachers_office","teachers' office","しょくいんしつ","school",4,"use","ティーチャーズ オフィス","teacher"],["school_nurses_office","school nurse's office","ほけんしつ","school",4,"use","スクール ナースィズ オフィス","nurse"],["school_principals_office","school principal's office","こうちょうしつ","school",4,"use","スクール プリンシパルズ オフィス","school"],["place_restroom","restroom","トイレ","places",4,"use","レストルーム","bathroom"],["place_entrance","entrance","げんかん・いりぐち","places",4,"use","エントランス","school"],["expr_go_straight","Go straight","まっすぐすすむ","expressions",4,"use","ゴウ ストレイト","go_straight"],["expr_turn_right","Turn right","みぎにまがる","expressions",4,"use","ターン ライト","turn_right"],["expr_turn_left","Turn left","ひだりにまがる","expressions",4,"use","ターン レフト","turn_left"],["expr_stop","Stop","とまる","expressions",4,"use","ストップ","stop_sign"],["action_get_up","get up","おきる","actions",4,"use","ゲット アップ","morning"],["action_wash_my_face","wash my face","かおをあらう","actions",4,"use","ウォッシュ マイ フェイス","wash"],["action_eat_breakfast","eat breakfast","あさごはんを食べる","actions",4,"use","イート ブレックファスト","bread"],["action_go_to_school","go to school","学校へいく","actions",4,"use","ゴウ トゥ スクール","school"],["action_eat_lunch","eat lunch","ひるごはんを食べる","actions",4,"use","イート ランチ","lunch"],["action_go_home","go home","いえにかえる","actions",4,"use","ゴウ ホウム","house"],["action_eat_dinner","eat dinner","ばんごはんを食べる","actions",4,"use","イート ディナー","curry_and_rice"],["action_take_a_bath","take a bath","おふろにはいる","actions",4,"use","テイク ア バス","bathroom"],["action_go_to_bed","go to bed","ねる","actions",4,"use","ゴウ トゥ ベッド","bed"],["cal_every_day","every day","まいにち","calendar",4,"use","エブリ デイ","calendar"],["feel_active","active","かっぱつな","feelings",5,"read","アクティブ","run"],["feel_famous","famous","ゆうめいな","feelings",5,"read","フェイマス","star"],["feel_friendly","friendly","したしみやすい","feelings",5,"read","フレンドリー","friend"],["feel_cheerful","cheerful","あかるい・げんきな","feelings",5,"read","チアフル","happy"],["feel_smart","smart","あたまがいい","feelings",5,"read","スマート","study"],["school_pe","P.E.","たいいく","school",5,"use","ピーイー","gym"],["school_arts_and_crafts","arts and crafts","ずこう","school",5,"use","アーツ アンド クラフツ","art"],["school_moral_education","moral education","どうとく","school",5,"read","モラル エデュケイション","heart"],["school_integrated_study","integrated studies","そうごう的な学習","school",5,"listen","インテグレイティッド スタディーズ","book"],["action_sing_well","sing well","じょうずに歌う","actions",5,"use","シング ウェル","sing"],["action_run_fast","run fast","はやく走る","actions",5,"use","ラン ファスト","run"],["action_do_kendama","do kendama","けんだまをする","actions",5,"use","ドゥ ケンダマ","kendama"],["action_play_soccer","play soccer","サッカーをする","sports",5,"use","プレイ サッカー","soccer"],["action_play_basketball","play basketball","バスケットボールをする","sports",5,"use","プレイ バスケットボール","basketball"],["action_play_baseball","play baseball","やきゅうをする","sports",5,"use","プレイ ベースボール","baseball"],["action_play_volleyball","play volleyball","バレーボールをする","sports",5,"use","プレイ バレーボール","volleyball"],["action_play_table_tennis","play table tennis","たっきゅうをする","sports",5,"use","プレイ テーブル テニス","table_tennis"],["action_play_badminton","play badminton","バドミントンをする","sports",5,"use","プレイ バドミントン","badminton"],["action_play_the_piano","play the piano","ピアノをひく","actions",5,"use","プレイ ザ ピアノ","piano"],["action_play_the_recorder","play the recorder","リコーダーをふく","actions",5,"use","プレイ ザ リコーダー","music"],["action_play_the_guitar","play the guitar","ギターをひく","actions",5,"use","プレイ ザ ギター","guitar"],["action_draw_pictures","draw pictures","えをかく","actions",5,"use","ドロー ピクチャーズ","draw"],["action_ride_a_unicycle","ride a unicycle","いちりんしゃに乗る","actions",5,"use","ライド ア ユニサイクル","unicycle"],["job_actor","actor","はいゆう","family",5,"read","アクター","actor"],["job_comedian","comedian","おわらいげいにん","family",5,"read","コメディアン","comedian"],["job_athlete","athlete","スポーツせんしゅ","family",5,"read","アスリート","run"],["job_baseball_player","baseball player","やきゅうせんしゅ","family",5,"use","ベースボール プレイヤー","baseball_player"],["job_tennis_player","tennis player","テニスせんしゅ","family",5,"use","テニス プレイヤー","tennis"],["job_figure_skater","figure skater","フィギュアスケーター","family",5,"read","フィギュア スケイター","figure_skater"],["job_florist","florist","おはなやさん","family",5,"read","フローリスト","florist"],["job_journalist","journalist","ジャーナリスト・きしゃ","family",5,"read","ジャーナリスト","journalist"],["job_designer","designer","デザイナー","family",5,"read","デザイナー","designer"],["job_robot_creator","robot creator","ロボットクリエイター","family",5,"read","ロボット クリエイター","robot_creator"],["job_astronaut","astronaut","うちゅうひこうし","family",5,"read","アストロノート","astronaut"],["job_zookeeper","zookeeper","どうぶつえんのしいくいん","family",5,"read","ズーキーパー","zookeeper"],["job_youtuber","YouTuber","ユーチューバー","family",5,"read","ユーチューバー","smartphone"],["job_game_creator","game creator","ゲームクリエイター","family",5,"read","ゲーム クリエイター","computer"],["num_one_hundred","one hundred","100（ひゃく）","numbers",5,"use","ワン ハンドレッド","one_hundred"],["everyday_tablet","tablet","タブレット","everyday",5,"use","タブレット","tablet"],["sport_racket","racket","ラケット","sports",5,"read","ラケット","racket"],["everyday_t_shirt","T-shirt","ティーシャツ","everyday",5,"use","ティーシャツ","t_shirt"],["everyday_sweater","sweater","セーター","everyday",5,"read","スウェター","sweater"],["everyday_smartphone","smartphone","スマートフォン","everyday",5,"use","スマートフォウン","smartphone"],["everyday_balloon","balloon","ふうせん","everyday",5,"read","バルーン","balloon"],["sport_dancing","dancing","ダンス","sports",5,"use","ダンシング","dance"],["sport_skiing","skiing","スキー","sports",5,"use","スキーイング","snow"],["food_grapes","grapes","ぶどう","food",5,"use","グレイプス","grape"],["food_persimmon","persimmon","かき","food",5,"read","パーシモン","persimmon"],["food_japanese_pear","Japanese pear","なし","food",5,"read","ジャパニーズ ペアー","japanese_pear"],["food_spinach","spinach","ほうれんそう","food",5,"read","スピニッチ","spinach"],["food_eggplant","eggplant","なす","food",5,"read","エッグプラント","eggplant"],["food_spaghetti","spaghetti","スパゲッティ","food",5,"use","スパゲティ","spaghetti"],["food_french_fries","French fries","フライドポテト","food",5,"use","フレンチ フライズ","french_fries"],["food_omelet","omelet","オムレツ","food",5,"use","オムレット","omelet"],["food_rice_ball","rice ball","おにぎり","food",5,"use","ライス ボール","rice_ball"],["food_rice_cake","rice cake","おもち","food",5,"read","ライス ケイク","rice_cake"],["food_fried_rice","fried rice","チャーハン","food",5,"use","フライド ライス","fried_rice"],["food_fried_chicken","fried chicken","からあげ・フライドチキン","food",5,"use","フライド チキン","fried_chicken"],["food_grilled_fish","grilled fish","やきざかな","food",5,"read","グリルド フィッシュ","grilled_fish"],["food_miso_soup","miso soup","みそしる","food",5,"use","ミソ スープ","miso_soup"],["food_noodles","noodles","めんるい","food",5,"read","ヌードルズ","ramen"],["food_ramen","ramen","ラーメン","food",5,"use","ラーメン","ramen"],["food_hot_pot","hot pot","なべ料理","food",5,"read","ホット ポット","hot_pot"],["food_squid","squid","いか","food",5,"read","スクウィッド","squid"],["food_seaweed","seaweed","のり・かいそう","food",5,"read","シーウィード","seaweed"],["food_shrimp","shrimp","えび","food",5,"read","シュリンプ","shrimp"],["food_salmon","salmon","さけ・サーモン","food",5,"read","サモン","salmon"],["food_orange_juice","orange juice","オレンジジュース","food",5,"use","オレンジ ジュース","orange_juice"],["food_soda","soda","ソーダ・たんさんいんりょう","food",5,"use","ソウダ","soda"],["food_green_tea","green tea","りょくちゃ","food",5,"use","グリーン ティー","green_tea"],["food_pudding","pudding","プリン","food",5,"use","プディング","pudding"],["food_yogurt","yogurt","ヨーグルト","food",5,"use","ヨウガート","yogurt"],["feel_delicious","delicious","おいしい","feelings",5,"use","デリシャス","cake"],["feel_sweet","sweet","あまい","feelings",5,"use","スウィート","donut"],["feel_bitter","bitter","にがい","feelings",5,"read","ビター","coffee"],["feel_sour","sour","すっぱい","feelings",5,"read","サワー","orange"],["feel_salty","salty","しょっぱい","feelings",5,"read","ソルティ","french_fries"],["feel_spicy","spicy","からい","feelings",5,"read","スパイシー","curry_and_rice"],["feel_soft","soft","やわらかい","feelings",5,"read","ソフト","pudding"],["feel_hard","hard","かたい","feelings",5,"read","ハード","rock"],["place_city_hall","city hall","しやくしょ","places",5,"read","シティ ホール","school"],["place_flower_shop","flower shop","おはなや","places",5,"use","フラワー ショップ","florist"],["place_bus_stop","bus stop","バスてい","places",5,"use","バス ストップ","bus_stop"],["place_stadium","stadium","スタジアム・きょうぎじょう","places",5,"read","ステイディアム","stadium"],["place_shrine","shrine","じんじゃ","places",5,"use","シュライン","shrine"],["place_castle","castle","おしろ","places",5,"use","キャッスル","castle"],["place_convenience_store","convenience store","コンビニ","places",5,"use","コンビニエンス ストア","convenience_store"],["place_amusement_park","amusement park","ゆうえんち","places",5,"use","アミューズメント パーク","amusement_park"],["expr_on","on","〜のうえに","expressions",5,"use","オン","prep_on"],["expr_in","in","〜のなかに","expressions",5,"use","イン","prep_in"],["expr_under","under","〜のしたに","expressions",5,"use","アンダー","prep_under"],["expr_by","by","〜のそばに","expressions",5,"use","バイ","prep_by"],["place_corner","corner","かど","places",5,"read","コーナー","turn_right"],["place_block","block","がいく・ブロック","places",5,"read","ブロック","go_straight"],["nature_hot","hot","あつい","nature",5,"use","ホット","sun"],["nature_cold","cold","さむい・つめたい","nature",5,"use","コウルド","snow"],["nature_warm","warm","あたたかい","nature",5,"use","ウォーム","spring"],["nature_waterfall","waterfall","たき","nature",5,"read","ウォーターフォール","waterfall"],["nature_cherry_blossoms","cherry blossoms","さくら","nature",5,"use","チェリー ブロッサムズ","cherry_blossoms"],["nature_sunrise","sunrise","ひので","nature",5,"read","サンライズ","sun"],["nature_sunset","sunset","ゆうやけ・ひのいり","nature",5,"read","サンセット","evening"],["nature_stars","stars","ほし（たくさん）","nature",5,"use","スターズ","star"],["nature_hot_spring","hot spring","おんせん","nature",5,"use","ホット スプリング","hot_spring"],["nature_autumn_leaves","autumn leaves","こうよう","nature",5,"read","オータム リーブズ","autumn_leaves"],["family_me","me","わたし","expressions",5,"use","ミー","happy"],["family_neighbor","neighbor","きんじょのひと","family",5,"read","ネイバー","house"],["feel_beautiful","beautiful","うつくしい","feelings",5,"use","ビューティフル","flower"],["feel_popular","popular","にんきのある","feelings",5,"read","ポピュラー","star"],["feel_fresh","fresh","しんせんな","feelings",5,"read","フレッシュ","apple"],["feel_exciting","exciting","わくわくする","feelings",5,"use","エキサイティング","excited"],["feel_interesting","interesting","おもしろい・きょうみぶかい","feelings",5,"use","インタレスティング","book"],["place_azerbaijan","Azerbaijan","アゼルバイジャン","places",6,"listen","アゼルバイジャン","azerbaijan"],["place_canada","Canada","カナダ","places",6,"read","カナダ","canada"],["place_chile","Chile","チリ","places",6,"read","チリ","chile"],["place_egypt","Egypt","エジプト","places",6,"read","エジプト","egypt"],["place_finland","Finland","フィンランド","places",6,"read","フィンランド","finland"],["place_germany","Germany","ドイツ","places",6,"read","ジャーマニー","germany"],["place_italy","Italy","イタリア","places",6,"read","イタリー","italy"],["place_kenya","Kenya","ケニア","places",6,"read","ケニア","kenya"],["place_new_zealand","New Zealand","ニュージーランド","places",6,"read","ニュー ジーランド","new_zealand"],["place_norway","Norway","ノルウェー","places",6,"read","ノーウェイ","norway"],["place_peru","Peru","ペルー","places",6,"read","ペルー","peru"],["place_saudi_arabia","Saudi Arabia","サウジアラビア","places",6,"listen","サウジ アレイビア","saudi_arabia"],["place_south_africa","South Africa","みなみアフリカ","places",6,"read","サウス アフリカ","south_africa"],["place_thailand","Thailand","タイ","places",6,"read","タイランド","thailand"],["place_the_maldives","the Maldives","モルディブ","places",6,"listen","ザ モルディブズ","the_maldives"],["place_the_philippines","the Philippines","フィリピン","places",6,"read","ザ フィリピンズ","the_philippines"],["place_the_uk","the U.K.","イギリス","places",6,"use","ザ ユーケイ","the_uk"],["place_the_us","the U.S.","アメリカ","places",6,"use","ザ ユーエス","the_us"],["sport_baseball_team","baseball team","やきゅう部","sports",6,"use","ベースボール チーム","baseball"],["sport_basketball_team","basketball team","バスケットボール部","sports",6,"use","バスケットボール チーム","basketball"],["sport_volleyball_team","volleyball team","バレーボール部","sports",6,"use","バレーボール チーム","volleyball"],["sport_soccer_team","soccer team","サッカー部","sports",6,"use","サッカー チーム","soccer"],["sport_tennis_team","tennis team","テニス部","sports",6,"use","テニス チーム","tennis"],["sport_track_team","track team","りくじょう部","sports",6,"use","トラック チーム","run"],["sport_table_tennis_team","table tennis team","たっきゅう部","sports",6,"use","テーブル テニス チーム","table_tennis"],["school_art_club","art club","びじゅつ部","school",6,"use","アート クラブ","art"],["school_computer_club","computer club","パソコン部","school",6,"use","コンピュータ クラブ","computer"],["school_drama_club","drama club","えんげき部","school",6,"use","ドラマ クラブ","actor"],["school_dance_club","dance club","ダンス部","school",6,"use","ダンス クラブ","dance"],["school_kendo_club","kendo club","けんどう部","school",6,"use","ケンドウ クラブ","momotaro"],["school_newspaper_club","newspaper club","しんぶん部","school",6,"use","ニュースペーパー クラブ","journalist"],["school_science_club","science club","かがく部","school",6,"use","サイエンス クラブ","science"],["school_brass_band","brass band","すいそうがく部","school",6,"use","ブラス バンド","music"],["school_chorus","chorus","がっしょう部","school",6,"use","コーラス","sing"],["job_voice_actor","voice actor","せいゆう","family",6,"read","ボイス アクター","comedian"],["job_manga_artist","manga artist","まんがか","family",6,"read","マンガ アーティスト","artist"],["job_soccer_player","soccer player","サッカーせんしゅ","family",6,"use","サッカー プレイヤー","soccer"],["job_nursery_teacher","nursery teacher","ほいくし","family",6,"read","ナーサリー ティーチャー","teacher"],["job_hair_stylist","hair stylist","びようし","family",6,"read","ヘア スタイリスト","hair_stylist"],["job_pharmacist","pharmacist","やくざいし","family",6,"read","ファーマシスト","pharmacist"],["school_entrance_ceremony","entrance ceremony","にゅうがくしき","school",6,"read","エントランス セレモニー","cherry_blossoms"],["school_art_festival","art festival","ずこう展・げいじゅつ祭","school",6,"read","アート フェスティバル","art"],["school_drama_festival","drama festival","がくげいかい・えんげき祭","school",6,"read","ドラマ フェスティバル","actor"],["school_music_festival","music festival","おんがくかい","school",6,"read","ミュージック フェスティバル","music"],["school_sports_day","sports day","うんどうかい","school",6,"use","スポーツ デイ","stadium"],["school_volunteer_day","volunteer day","ボランティアの日","school",6,"read","ボランティア デイ","help"],["school_camping_trip","camping trip","キャンプ・林間学校","school",6,"read","キャンピング トリップ","forest"],["school_field_trip","field trip","えんそく・社会科見学","school",6,"use","フィールド トリップ","bus_stop"],["school_school_trip","school trip","しゅうがくりょこう","school",6,"use","スクール トリップ","castle"],["school_swimming_meet","swimming meet","すいえいたいかい","school",6,"read","スウィミング ミート","swimming_pool"],["school_graduation_ceremony","graduation ceremony","そつぎょうしき","school",6,"read","グラデュエイション セレモニー","school"],["cal_hanami","hanami","おはなみ","calendar",6,"use","ハナミ","cherry_blossoms"],["cal_doll_festival","the Doll Festival","ひなまつり","calendar",6,"read","ザ ドール フェスティバル","doll_festival"],["cal_childrens_day","Children's Day","こどもの日","calendar",6,"use","チルドレンズ デイ","childrens_day"],["cal_star_festival","the Star Festival","たなばた","calendar",6,"read","ザ スター フェスティバル","star_festival"],["cal_summer_festival","a summer festival","なつまつり","calendar",6,"use","ア サマー フェスティバル","summer"],["cal_fireworks_festival","a fireworks festival","はなびたいかい","calendar",6,"use","ア ファイアワークス フェスティバル","fireworks_festival"],["cal_tsukimi","tsukimi","おつきみ","calendar",6,"read","ツキミ","moon"],["cal_momijigari","momijigari","もみじがり","calendar",6,"read","モミジガリ","autumn_leaves"],["cal_shichi_go_san","shichi-go-san","しちごさん","calendar",6,"read","シチゴサン","shrine"],["cal_oshogatsu","oshogatsu","おしょうがつ","calendar",6,"use","オショウガツ","oshogatsu"],["cal_setsubun","setsubun","せつぶん","calendar",6,"read","セツブン","demon"],["cal_snow_festival","a snow festival","ゆきまつり","calendar",6,"read","ア スノウ フェスティバル","snow"],["food_japanese_food","Japanese food","わしょく","food",6,"use","ジャパニーズ フード","sushi"],["food_japanese_sweets","Japanese sweets","わがし","food",6,"use","ジャパニーズ スウィーツ","rice_cake"],["food_matcha","matcha","まっちゃ","food",6,"use","マッチャ","green_tea"],["action_brush_my_teeth","brush my teeth","はをみがく","actions",6,"use","ブラッシュ マイ ティース","brush"],["action_take_out_garbage","take out the garbage","ゴミをだす","actions",6,"read","テイク アウト ザ ガーベジ","clean"],["action_leave_my_house","leave my house","いえをでる","actions",6,"read","リーブ マイ ハウス","house"],["action_clean_my_room","clean my room","へやをそうじする","actions",6,"use","クリーン マイ ルーム","clean"],["action_do_my_homework","do my homework","しゅくだいをする","actions",6,"use","ドゥ マイ ホウムワーク","study"],["action_play_with_friends","play with my friends","ともだちと遊ぶ","actions",6,"use","プレイ ウィズ マイ フレンズ","friend"],["action_watch_tv","watch TV","テレビを見る","actions",6,"use","ウォッチ ティービー","tablet"],["action_walk_the_dog","walk the dog","いぬのさんぽをする","actions",6,"use","ウォーク ザ ドッグ","dog"],["action_cook_dinner","cook dinner","ばんごはんを作る","actions",6,"use","クック ディナー","cook"],["action_set_the_table","set the table","しょっきをならべる","actions",6,"read","セット ザ テーブル","desk"],["action_clear_the_table","clear the table","しょっきをかたづける","actions",6,"read","クリア ザ テーブル","clean"],["action_wash_the_dishes","wash the dishes","おさらをあらう","actions",6,"use","ウォッシュ ザ ディッシーズ","wash"],["action_clean_the_bath","clean the bath","おふろそうじをする","actions",6,"read","クリーン ザ バス","bathroom"],["cal_at_5_00","at 5:00","5じに","calendar",6,"use","アット ファイブ","at_5_00"],["cal_at_10_30","at 10:30","10じ30ぷんに","calendar",6,"use","アット テン サーティ","at_10_30"],["cal_usually","usually","たいてい","expressions",6,"use","ユージュアリー","always"],["action_saw","saw","みた（seeの過去形）","actions",6,"use","ソー","eye"],["action_ate","ate","たべた（eatの過去形）","actions",6,"use","エイト","eat"],["action_go","go","いく","actions",6,"use","ゴウ","walk"],["action_went","went","いった（goの過去形）","actions",6,"use","ウェント","walk"],["action_enjoy","enjoy","たのしむ","actions",6,"use","エンジョイ","happy"],["action_enjoyed","enjoyed","たのしんだ（過去形）","actions",6,"use","エンジョイド","happy"],["action_visit","visit","おとずれる","actions",6,"read","ビジット","castle"],["action_visited","visited","おとずれた（過去形）","actions",6,"read","ビジティッド","castle"],["action_made","made","つくった（makeの過去形）","actions",6,"use","メイド","cook"],["action_talked","talked","はなした（過去形）","actions",6,"use","トークト","talk"],["action_sang","sang","うたった（singの過去形）","actions",6,"use","サング","sing"],["action_cooked","cooked","りょうりした（過去形）","actions",6,"use","クックト","cook"],["action_watched","watched","みた（watchの過去形）","actions",6,"use","ウォッチト","eye"],["action_played","played","あそんだ・した（過去形）","actions",6,"use","プレイド","play"],["action_practice","practice","れんしゅうする","actions",6,"use","プラクティス","soccer"],["action_practiced","practiced","れんしゅうした（過去形）","actions",6,"use","プラクティスト","soccer"],["action_try","try","ちょうせんする","actions",6,"use","トライ","jump"],["action_tried","tried","ちょうせんした（過去形）","actions",6,"use","トライド","jump"],["action_washed","washed","あらった（過去形）","actions",6,"use","ウォッシュト","wash"],["action_walked","walked","あるいた（過去形）","actions",6,"use","ウォークト","walk"],["action_like","like","すき","feelings",3,"use","ライク","heart"],["action_love","love","だいすき","feelings",6,"use","ラブ","heart"],["action_have","have","もっている","actions",6,"use","ハブ","bag"],["action_want","want","ほしい","feelings",6,"use","ウォント","present"],["action_climb","climb","のぼる","actions",6,"read","クライム","mountain"],["action_fly","fly","とぶ","actions",6,"use","フライ","bird"],["action_stand_up","stand up","たちあがる","actions",3,"use","スタンド アップ","go_straight"],["action_sit_down","sit down","すわる","actions",3,"use","シット ダウン","chair"],["action_singing","singing","歌うこと","actions",6,"use","シンギング","sing"],["action_cooking","cooking","りょうりすること","actions",6,"use","クッキング","cook"],["action_running","running","走ること","actions",6,"use","ランニング","run"],["action_fishing","fishing","つりをすること","actions",6,"use","フィッシング","fish"],["sport_sports","sports","スポーツ","sports",6,"use","スポーツ","ball"],["everyday_kendama","kendama","けんだま","everyday",5,"use","ケンダマ","kendama"],["action_sewing","sewing","さいほう・ぬうこと","actions",6,"read","ソウイング","sweater"],["action_jumping_rope","jumping rope","なわとびをすること","actions",6,"use","ジャンピング ロウプ","jump"],["action_riding_a_unicycle","riding a unicycle","いちりんしゃに乗ること","actions",6,"use","ライディング ア ユニサイクル","unicycle"],["action_drawing_pictures","drawing pictures","えをかくこと","actions",6,"use","ドローイング ピクチャーズ","draw"],["action_making_sweets","making sweets","おかし作り","actions",6,"use","メイキング スウィーツ","cake"],["action_playing_the_piano","playing the piano","ピアノをひくこと","actions",6,"use","プレイング ザ ピアノ","piano"],["action_playing_the_recorder","playing the recorder","リコーダーをふくこと","actions",6,"use","プレイング ザ リコーダー","music"],["action_playing_video_games","playing video games","テレビゲームをすること","actions",6,"use","プレイング ビデオ ゲームズ","tablet"],["animal_chimpanzee","chimpanzee","チンパンジー","animals",6,"read","チンパンジー","chimpanzee"],["animal_hippo","hippo","かば","animals",6,"read","ヒッポウ","hippo"],["animal_kangaroo","kangaroo","カンガルー","animals",6,"read","カンガルー","kangaroo"],["animal_orangutan","orangutan","オランウータン","animals",6,"read","オランウータン","orangutan"],["animal_polar_bear","polar bear","しろくま","animals",6,"read","ポウラー ベアー","polar_bear"],["animal_red_panda","red panda","レッサーパンダ","animals",6,"read","レッド パンダ","red_panda"],["animal_eagle","eagle","わし","animals",6,"read","イーグル","eagle"],["animal_caterpillar","caterpillar","あおむし・いもむし","animals",6,"read","キャタピラー","caterpillar"],["animal_grasshopper","grasshopper","ばった","animals",6,"read","グラスホッパー","grasshopper"],["animal_dugong","dugong","ジュゴン","animals",6,"listen","デュゴン","dugong"],["animal_jellyfish","jellyfish","くらげ","animals",6,"read","ジェリーフィッシュ","jellyfish"],["animal_sea_turtle","sea turtle","うみがめ","animals",6,"read","シー タートル","sea_turtle"],["animal_seal","seal","あざらし","animals",6,"read","シール","seal"],["nature_rain_forest","rain forest","ねったいうりん","nature",6,"read","レイン フォレスト","rain_forest"],["nature_desert","desert","さばく","nature",6,"read","デズァート","desert"],["nature_savanna","savanna","サバンナ","nature",6,"read","サバンナ","savanna"],["nature_nuts","nuts","きのみ・ナッツ","food",6,"read","ナッツ","tree"],["nature_leaves","leaves","はっぱ","nature",6,"read","リーブズ","autumn_leaves"],["nature_fruits","fruits","くだもの","food",6,"use","フルーツ","apple"],["nature_bugs","bugs","むし","animals",6,"read","バグズ","caterpillar"],["body_fur","fur","けがわ・たいもう","body",6,"read","ファー","bear"],["body_wing","wing","つばさ","body",6,"read","ウィング","eagle"],["body_feather","feather","はね","body",6,"read","フェザー","bird"],["body_shell","shell","こうら・かいがら","body",6,"read","シェル","sea_turtle"],["body_horn","horn","つの","body",6,"read","ホーン","cow"],["place_junior_high_school","junior high school","ちゅうがっこう","school",6,"use","ジュニア ハイ スクール","school"],["place_swimming_pool","swimming pool","プール","places",6,"use","スウィミング プール","swimming_pool"],["place_department_store","department store","デパート","places",6,"use","デパートメント ストア","department_store"],["num_twenty_one","twenty-one","21（にじゅういち）","numbers",4,"use","トゥエンティ ワン","twenty_one"],["num_one_hundred_and_one","one hundred and one","101（ひゃくいち）","numbers",6,"read","ワン ハンドレッド アンド ワン","one_hundred_and_one"],["num_two_hundred","two hundred","200（にひゃく）","numbers",6,"use","トゥー ハンドレッド","two_hundred"]];var es={listen:"聞いて分かる",read:"読んで分かる",use:"使える"},U=["all","3-4","5-6"],N={all:"全学年","3-4":"3・4年生","5-6":"5・6年生"};function se(o){return o<=4?"3-4":"5-6"}function ia(o){return o.map(([e,t,s,a,i,r,n,l])=>({id:e,en:t,ja:s,category:a,grade:i,stage:r,phonetic:n,illustrationKey:l??t.toLowerCase().replace(/\s+/g,"_"),audioKey:e}))}var $=ia([...Qt,...Zt,...Yt,...Xt]),ra=new Map($.map(o=>[o.id,o])),Pe=new Map;for(let o of $){let e=Pe.get(o.category);e?e.push(o):Pe.set(o.category,[o])}function z(o){return o==="all"?$:Pe.get(o)??[]}function Q(o,e){let t=z(o);return e==="all"?[...t]:t.filter(s=>se(s.grade)===e)}function Ce(o){return ra.get(o)}function ft(o,e="all"){return e==="all"?o==="all"?$.length:Pe.get(o)?.length??0:Q(o,e).length}var Z=[{id:"char_1",nameJa:"そら",image:"assets/characters/sora.webp",accent:"#2B7A9B",softBg:"#E0F2FE",roleMode:"encyclopedia",greeting:"カードをみて、発音と4線のつづりをたしかめよう！",cheerCorrect:["バッチリ！よく覚えているね！","その調子！すごく上手だよ！"],cheerTryAgain:["もう一回、音を聴いてみよう！","だいじょうぶ、つぎはいけるよ！"]},{id:"char_2",nameJa:"りく",image:"assets/characters/riku.webp",accent:"#C97A2B",softBg:"#FEF3C7",roleMode:"memory",greeting:"えいごと にほんご のペアをさがしてみよう！",cheerCorrect:["やったね！ペアはっけん！","すごい記憶力だね！"],cheerTryAgain:["どこにあったかな？思い出してみよう！","おしい！つぎはきっと見つかるよ！"]},{id:"char_3",nameJa:"さく",image:"assets/characters/saku.webp",accent:"#EA580C",softBg:"#FFEDD5",roleMode:"karuta",greeting:"音をよく聴いて、すばやくカードを取ろう！",cheerCorrect:["ナイススピード！すごい！","コンボだ！どんどんいこう！"],cheerTryAgain:["あわてなくて大丈夫！もう一回聴こう！","つぎのカードでとりかえそう！"]},{id:"char_4",nameJa:"かい",image:"assets/characters/kai.webp",accent:"#2563EB",softBg:"#DBEAFE",roleMode:"spell",greeting:"4線の位置をみながら、つづりをならべてみよう！",cheerCorrect:["せいかい！スペルマスターだね！","かんぺきな つづりだよ！"],cheerTryAgain:["ヒントボタンも使ってみてね！","さいしょの文字から考えてみよう！"]},{id:"char_5",nameJa:"つき",image:"assets/characters/tsuki.webp",accent:"#0284C7",softBg:"#E0F2FE",roleMode:"home",greeting:"きょうも楽しく英単語にチャレンジしよう！",cheerCorrect:["いいね！最高だよ！","パワー全開だね！"],cheerTryAgain:["ドンマイ！つぎは決めよう！","あとちょっとだよ！"]},{id:"char_6",nameJa:"なみ",image:"assets/characters/nami.webp",accent:"#3730A3",softBg:"#E0E7FF",roleMode:"writing",greeting:"赤い線（ベースライン）を意識して、ていねいに書こう！",cheerCorrect:["とてもきれいに書けたね！","文字のバランスがバッチリだよ！"],cheerTryAgain:["なぞりガイドをオンにして練習しよう！","ゆっくりていねいに書いてみよう！"]}],oa={id:"char_5",nameJa:"つき",image:"assets/characters/tsuki.webp",accent:"#0D9488",softBg:"#CCFBF1",roleMode:"listening",greeting:"ネイティブの英語をよく聴いて、あてはまるカードを選ぼう！",cheerCorrect:["せいかい！耳がすごくいいね！","バッチリ聞きとれたね！すごい！","ナイスリスニング！その調子だよ！"],cheerTryAgain:["おしい！もういちど音を聴いておぼえよう！","だいじょうぶ！つぎはきっと聞きとれるよ！"]},na={id:"char_3",nameJa:"さく",image:"assets/characters/saku.webp",accent:"#BE123C",softBg:"#FFE4E6",roleMode:"timeattack",greeting:"60びょうで何もん答えられるかな？イラストとヒントを見てテンポよく選ぼう！",cheerCorrect:["すばやい！ナイススピード！","バッチリ！そのテンポでいこう！","すごい！ハイスコアねらえるよ！"],cheerTryAgain:["ドンマイ！つぎのもんだいでとりかえそう！","おしい！あせらずに選んでみよう！"]},la={id:"char_1",nameJa:"そら",image:"assets/characters/sora.webp",accent:"#0F766E",softBg:"#E6F7F5",roleMode:"records",greeting:"これまでに がんばった きろくを みてみよう！バッジあつめも たのしいよ！",cheerCorrect:["すごい！どんどん せいちょうしてるね！","まいにち コツコツ がんばってるね！"],cheerTryAgain:["あせらずに じぶんのペースで すすもう！"]},ca={id:"char_1",nameJa:"そら",image:"assets/characters/sora.webp",accent:"#7C3AED",softBg:"#F3E8FF",roleMode:"flashcard",greeting:"じぶんのペースで カードをめくって、おぼえた単語をチェックしよう！",cheerCorrect:["バッチリ！しっかり おぼえているね！","すごい！その調子で どんどんすすめよう！","かんぺき！もうマスターしたね！"],cheerTryAgain:["だいじょうぶ！あとで もういちど復習しよう！","つぎは きっと思いだせるよ！発音も聴いてみてね！"]},da={id:"char_2",nameJa:"りく",image:"assets/characters/riku.webp",accent:"#D97706",softBg:"#FEF3C7",roleMode:"stickerbook",greeting:"がんばった ごほうびのシールが どんどんあつまるよ！コンプリートをめざそう！",cheerCorrect:["わぁ！あたらしいシールを ゲットしたね！","キラキラのシールが ふえたよ！"],cheerTryAgain:["まだないシールの ヒントをみて チャレンジしてみよう！"]},ha={id:"char_4",nameJa:"かい",image:"assets/characters/kai.webp",accent:"#15803D",softBg:"#DCFCE7",roleMode:"wordpuzzle",greeting:"バラバラのアルファベットをならびかえて、英単語をかんせいさせよう！",cheerCorrect:["せいかい！パズルクリアおめでとう！","バッチリ！つづりをよくおぼえているね！","すごい！ひらめきバツグンだね！"],cheerTryAgain:["おしい！文字のじゅんばんをもういちど見てみよう！","ヒントボタンやゆっくり発音もつかってみてね！"]},ua={id:"char_5",nameJa:"つき",image:"assets/characters/tsuki.webp",accent:"#16A34A",softBg:"#DCFCE7",roleMode:"lesson",greeting:"リスニング・かるた・スペル・4線なぞりが次々に登場！テンポよくステップアップしよう！",cheerCorrect:["せいかい！バッチリだよ！","すごい！その調子でステップアップ！","ナイス！どんどんレベルアップしてるね！"],cheerTryAgain:["おしい！こたえを聞いておぼえよう！","だいじょうぶ！つぎのもんだいでとりかえそう！"]},pa={id:"char_3",nameJa:"さく",image:"assets/characters/saku.webp",accent:"#E11D48",softBg:"#FFE4E6",roleMode:"battle",greeting:"CPUとのスピード対戦や、1台で友だちと遊べる2人対戦（対面モード）にちょうせんしよう！",cheerCorrect:["ナイススピード！しょうりにちかづいたよ！","はやい！すごい反射神経だね！"],cheerTryAgain:["あきらめないで！つぎのカードでぎゃくてんだ！"]};function y(o){return o==="lesson"?ua:o==="battle"?pa:o==="flashcard"?ca:o==="listening"?oa:o==="timeattack"?na:o==="records"?la:o==="stickerbook"?da:o==="wordpuzzle"?ha:Z.find(e=>e.roleMode===o)||Z[4]}var ae=[{id:"minigames",labelJa:"ミニゲーム",pageLabel:"1ページ",icon:"🎮",accent:"#EA580C",softBg:"#FFF1E6",paperTint:"#FFFBF5",subtitle:"いろいろなミニゲームにチャレンジしてあつめよう！"},{id:"learning",labelJa:"学習・暗記",pageLabel:"2ページ",icon:"📚",accent:"#0F766E",softBg:"#E6F7F5",paperTint:"#F5FCFA",subtitle:"英単語をたくさんおぼえてシールをふやそう！"},{id:"records",labelJa:"連続・きろく",pageLabel:"3ページ",icon:"🔥",accent:"#DB2777",softBg:"#FCE7F3",paperTint:"#FFF7FB",subtitle:"コンボやノーミス、毎日ログインのきろくごほうび！"},{id:"special",labelJa:"スペシャル",pageLabel:"4ページ",icon:"✨",accent:"#7C3AED",softBg:"#F3E8FF",paperTint:"#FAF7FF",subtitle:"ハイスコアやスゴわざ達成でもらえるレアシール！"}],He=["karuta","memory","spell","wordpuzzle","writing","listening","timeattack","flashcard"];function ma(o){let e=new Set(o),t=0;for(let s of L){let a=z(s.id);a.length>0&&a.every(i=>e.has(i.id))&&(t+=1)}return t}function ts(o){let e=o.timeAttackRanking.reduce((t,s)=>Math.max(t,s.maxCombo||0),0);return Math.max(o.rewardStickers?.bestCombo||0,o.spellBestStreak||0,o.wordPuzzleBestStreak||0,e)}var Y=[{id:"karuta_first",category:"minigames",title:"かるたデビュー",hint:"英語かるたを1かいクリアしよう",comment:"英語かるた初クリアおめでとう！すばやい反応がカッコいいよ！",rarity:1,shape:"circle",bgColor:"#FFEDD5",bgColor2:"#FDBA74",borderColor:"#EA580C",accentColor:"#C2410C",tiltDeg:-3,targetMode:"karuta",artKey:"karuta",evaluate:o=>{let t=(o.studyRecord.modeClears.karuta||0)>=1||o.karutaBestCards>0;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"memory_first",category:"minigames",title:"ペアはっけん！",hint:"神経衰弱を1かいクリアしよう",comment:"カードの位置をよくおぼえていたね！ナイス記憶力！",rarity:1,shape:"scallop",bgColor:"#FEF3C7",bgColor2:"#FCD34D",borderColor:"#D97706",accentColor:"#B45309",tiltDeg:2.5,targetMode:"memory",artKey:"memory",evaluate:o=>{let t=(o.studyRecord.modeClears.memory||0)>=1||o.memoryBestTurns4!==null||o.memoryBestTurns6!==null;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"spell_first",category:"minigames",title:"スペルの達人",hint:"スペルチャレンジを1かいクリアしよう",comment:"4線を見ながらバッチリつづりを並べられたね！",rarity:1,shape:"shield",bgColor:"#DBEAFE",bgColor2:"#93C5FD",borderColor:"#2563EB",accentColor:"#1D4ED8",tiltDeg:-2,targetMode:"spell",artKey:"spell",evaluate:o=>{let t=(o.studyRecord.modeClears.spell||0)>=1||o.spellBestStreak>0;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"writing_first",category:"minigames",title:"きれいな文字",hint:"書く練習で1語せいかいしよう",comment:"ていねいに4線へ書けたね！バランスもすごくきれい！",rarity:1,shape:"circle",bgColor:"#E0E7FF",bgColor2:"#A5B4FC",borderColor:"#4F46E5",accentColor:"#3730A3",tiltDeg:3,targetMode:"writing",artKey:"writing",evaluate:o=>{let e=o.studyRecord.modeClears.writing||0,t=e>=1;return{unlocked:t,progressText:t?`${e}語せいかい`:"あと1語",current:Math.min(1,e),target:1}}},{id:"listening_first",category:"minigames",title:"みみの名探偵",hint:"リスニングクイズを1かいクリアしよう",comment:"英語の発音をしっかり聴きとれたね！耳がとってもいいよ！",rarity:1,shape:"scallop",bgColor:"#CCFBF1",bgColor2:"#5EEAD4",borderColor:"#0D9488",accentColor:"#0F766E",tiltDeg:-2.5,targetMode:"listening",artKey:"listening",evaluate:o=>{let t=(o.studyRecord.modeClears.listening||0)>=1||o.listeningBestScore>0;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"timeattack_first",category:"minigames",title:"スピードスター",hint:"タイムアタックを1かいクリアしよう",comment:"60秒スピード勝負をやりきったね！つぎはハイスコアを狙おう！",rarity:1,shape:"hexagon",bgColor:"#FFE4E6",bgColor2:"#FDA4AF",borderColor:"#E11D48",accentColor:"#BE123C",tiltDeg:2,targetMode:"timeattack",artKey:"timeattack",evaluate:o=>{let t=(o.studyRecord.modeClears.timeattack||0)>=1||o.timeAttackBestScore>0;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"flashcard_first",category:"minigames",title:"カードめくり名人",hint:"暗記カードテストを1かいクリアしよう",comment:"じぶんのペースでコツコツ復習できたね！すごいぞ！",rarity:1,shape:"circle",bgColor:"#F3E8FF",bgColor2:"#D8B4FE",borderColor:"#7C3AED",accentColor:"#6D28D9",tiltDeg:-1.5,targetMode:"flashcard",artKey:"flashcard",evaluate:o=>{let t=(o.studyRecord.modeClears.flashcard||0)>=1||o.flashcardBestKnown>0;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"wordpuzzle_first",category:"minigames",title:"パズル名人",hint:"ワードパズルを1かいクリアしよう",comment:"バラバラの文字をバッチリならびかえたね！ひらめきバツグン！",rarity:1,shape:"hexagon",bgColor:"#DCFCE7",bgColor2:"#86EFAC",borderColor:"#16A34A",accentColor:"#15803D",tiltDeg:2.5,targetMode:"wordpuzzle",artKey:"wordpuzzle",evaluate:o=>{let t=(o.studyRecord.modeClears.wordpuzzle||0)>=1||o.wordPuzzleBestScore>0;return{unlocked:t,progressText:t?"クリア！":"あと1かい",current:t?1:0,target:1}}},{id:"all_games_played",category:"minigames",title:"全ゲーム制覇",hint:"8つのミニゲームをすべて1かい以上クリアしよう",comment:"すべてのミニゲームを制覇！キミはほんもののオールラウンダーだ！",rarity:3,shape:"star",bgColor:"#FEF9C3",bgColor2:"#FDE047",borderColor:"#CA8A04",accentColor:"#A16207",tiltDeg:1.5,targetMode:"home",artKey:"crown_game",evaluate:o=>{let e=0;for(let s of He)(o.studyRecord.modeClears[s]||0)>=1&&(e+=1);let t=e>=He.length;return{unlocked:t,progressText:t?"全制覇！":`${e}/${He.length}モード`,current:e,target:He.length}}},{id:"words_1",category:"learning",title:"はじめの一歩",hint:"英単語を1語おぼえよう",comment:"さいしょの英単語をゲット！ここからたくさんの単語に出会おうね！",rarity:1,shape:"circle",bgColor:"#DCFCE7",bgColor2:"#86EFAC",borderColor:"#16A34A",accentColor:"#15803D",tiltDeg:-2.5,targetMode:"encyclopedia",artKey:"sprout",evaluate:o=>{let e=o.studiedWordIds.length;return{unlocked:e>=1,progressText:e>=1?"ゲット！":"あと1語",current:Math.min(1,e),target:1}}},{id:"words_10",category:"learning",title:"たんご10ご達成",hint:"英単語を10語おぼえよう",comment:"10語おぼえたよ！毎日の積み重ねがパワーになっているね！",rarity:1,shape:"scallop",bgColor:"#FEE2E2",bgColor2:"#FCA5A5",borderColor:"#DC2626",accentColor:"#B91C1C",emblemText:"10",tiltDeg:2.5,targetMode:"encyclopedia",artKey:"apple_10",evaluate:o=>{let e=o.studiedWordIds.length;return{unlocked:e>=10,progressText:e>=10?"10語達成！":`あと${10-e}語`,current:Math.min(10,e),target:10}}},{id:"words_30",category:"learning",title:"たんご30ご達成",hint:"英単語を30語おぼえよう",comment:"30語クリア！英語のことばがどんどん身についているね！",rarity:2,shape:"shield",bgColor:"#E0F2FE",bgColor2:"#7DD3FC",borderColor:"#0284C7",accentColor:"#0369A1",emblemText:"30",tiltDeg:-2,targetMode:"encyclopedia",artKey:"book_30",evaluate:o=>{let e=o.studiedWordIds.length;return{unlocked:e>=30,progressText:e>=30?"30語達成！":`あと${30-e}語`,current:Math.min(30,e),target:30}}},{id:"words_50",category:"learning",title:"たんごマスター50",hint:"英単語を50語おぼえよう",comment:"50語もマスター！いろんなカテゴリの単語が読めるようになったね！",rarity:2,shape:"star",bgColor:"#FEF3C7",bgColor2:"#FBBF24",borderColor:"#D97706",accentColor:"#B45309",emblemText:"50",tiltDeg:3,targetMode:"encyclopedia",artKey:"star_50",evaluate:o=>{let e=o.studiedWordIds.length;return{unlocked:e>=50,progressText:e>=50?"50語達成！":`あと${50-e}語`,current:Math.min(50,e),target:50}}},{id:"words_100",category:"learning",title:"100語の大台！",hint:"英単語を100語おぼえよう",comment:"ついに100語突破！すごい努力だね、きらめく金メダルをおくるよ！",rarity:3,shape:"ribbon",bgColor:"#FFEDD5",bgColor2:"#FB923C",borderColor:"#EA580C",accentColor:"#9A3412",emblemText:"100",tiltDeg:-3,targetMode:"encyclopedia",artKey:"medal_100",evaluate:o=>{let e=o.studiedWordIds.length;return{unlocked:e>=100,progressText:e>=100?"100語達成！":`あと${100-e}語`,current:Math.min(100,e),target:100}}},{id:"words_300",category:"learning",title:"英単語はかせ",hint:"英単語を300語おぼえよう",comment:"300語マスター！キミはもう立派な英単語はかせだよ！",rarity:3,shape:"hexagon",bgColor:"#EDE9FE",bgColor2:"#C4B5FD",borderColor:"#7C3AED",accentColor:"#5B21B6",emblemText:"300",tiltDeg:2,targetMode:"encyclopedia",artKey:"grad_300",evaluate:o=>{let e=o.studiedWordIds.length;return{unlocked:e>=300,progressText:e>=300?"300語達成！":`あと${300-e}語`,current:Math.min(300,e),target:300}}},{id:"category_master",category:"learning",title:"カテゴリ制覇",hint:"どれか1つのカテゴリをぜんぶおぼえよう",comment:"ひとつのカテゴリをコンプリート！ぜんぶ覚えきったね！",rarity:2,shape:"scallop",bgColor:"#CCFBF1",bgColor2:"#2DD4BF",borderColor:"#0F766E",accentColor:"#115E59",tiltDeg:-1.5,targetMode:"encyclopedia",artKey:"wreath",evaluate:o=>{let e=ma(o.studiedWordIds);return{unlocked:e>=1,progressText:e>=1?`${e}カテゴリ制覇`:"あと1カテゴリ",current:Math.min(1,e),target:1}}},{id:"combo_5",category:"records",title:"5コンボの星",hint:"ミニゲームで5コンボを達成しよう",comment:"5れんぞく正解！リズムにのってどんどん答えられたね！",rarity:1,shape:"star",bgColor:"#FEF3C7",bgColor2:"#FDBA74",borderColor:"#EA580C",accentColor:"#C2410C",emblemText:"5",tiltDeg:-3,targetMode:"karuta",artKey:"combo_5",evaluate:o=>{let e=ts(o);return{unlocked:e>=5,progressText:e>=5?`最大${e}コンボ`:`いま ${e}/5`,current:Math.min(5,e),target:5}}},{id:"combo_10",category:"records",title:"10コンボの稲妻",hint:"ミニゲームで10コンボを達成しよう",comment:"10れんぞく正解！電光石火の集中力にびっくりだよ！",rarity:3,shape:"hexagon",bgColor:"#FEF9C3",bgColor2:"#FACC15",borderColor:"#CA8A04",accentColor:"#A16207",emblemText:"10",tiltDeg:2.5,targetMode:"timeattack",artKey:"combo_10",evaluate:o=>{let e=ts(o);return{unlocked:e>=10,progressText:e>=10?`最大${e}コンボ`:`いま ${e}/10`,current:Math.min(10,e),target:10}}},{id:"perfect_1",category:"records",title:"ノーミスはなまる",hint:"ミニゲームをノーミスで1かいクリアしよう",comment:"1もんもまちがえずにクリア！大きな赤いはなまるをあげるよ！",rarity:2,shape:"scallop",bgColor:"#FFE4E6",bgColor2:"#FDA4AF",borderColor:"#E11D48",accentColor:"#BE123C",tiltDeg:-2,targetMode:"listening",artKey:"hanamaru",evaluate:o=>{let e=o.studyRecord.perfectClears||0;return{unlocked:e>=1,progressText:e>=1?`${e}かい達成！`:"あと1かい",current:Math.min(1,e),target:1}}},{id:"perfect_3",category:"records",title:"パーフェクト3連",hint:"ミニゲームをノーミスで3かいクリアしよう",comment:"ノーミスを3かいも達成！バツグンの正確さだね！",rarity:3,shape:"shield",bgColor:"#E0F2FE",bgColor2:"#60A5FA",borderColor:"#2563EB",accentColor:"#1E40AF",tiltDeg:3,targetMode:"spell",artKey:"diamond_3",evaluate:o=>{let e=o.studyRecord.perfectClears||0;return{unlocked:e>=3,progressText:e>=3?`${e}かい達成！`:`いま ${e}/3`,current:Math.min(3,e),target:3}}},{id:"streak_3",category:"records",title:"3日れんぞく",hint:"デイリースタンプを3日れんぞくでゲットしよう",comment:"3日つづけて学習したね！いい習慣がついてきたよ！",rarity:2,shape:"circle",bgColor:"#FCE7F3",bgColor2:"#F9A8D4",borderColor:"#DB2777",accentColor:"#9D174D",tiltDeg:-2.5,artKey:"sakura_3",evaluate:o=>{let e=Math.max(o.dailyStamps.bestStreak,o.dailyStamps.currentStreak);return{unlocked:e>=3,progressText:e>=3?`${e}日れんぞく！`:`いま ${e}/3日`,current:Math.min(3,e),target:3}}},{id:"streak_7",category:"records",title:"7日れんぞく王",hint:"デイリースタンプを7日れんぞくでゲットしよう",comment:"1しゅうかん毎日がんばったね！コツコツ続けるキミは最高だよ！",rarity:3,shape:"ribbon",bgColor:"#F3E8FF",bgColor2:"#F472B6",borderColor:"#A21CAF",accentColor:"#86198F",tiltDeg:2,artKey:"rainbow_7",evaluate:o=>{let e=Math.max(o.dailyStamps.bestStreak,o.dailyStamps.currentStreak);return{unlocked:e>=7,progressText:e>=7?`${e}日れんぞく！`:`いま ${e}/7日`,current:Math.min(7,e),target:7}}},{id:"study_10min",category:"records",title:"コツコツ10分",hint:"ごうけい10ぷん以上べんきょうしよう",comment:"10ぷん以上しっかり学習できたね！集中力がすばらしいよ！",rarity:2,shape:"circle",bgColor:"#E0E7FF",bgColor2:"#818CF8",borderColor:"#4338CA",accentColor:"#312E81",tiltDeg:-1.5,targetMode:"encyclopedia",artKey:"clock_10",evaluate:o=>{let e=o.studyRecord.totalStudySeconds||0,t=Math.floor(e/60);return{unlocked:e>=600,progressText:e>=600?`${t}ふん達成！`:`あと${Math.max(1,10-t)}ふん`,current:Math.min(600,e),target:600}}},{id:"timeattack_best",category:"special",title:"ハイスコア更新！",hint:"タイムアタックでハイスコアを記録しよう",comment:"タイムアタックで新記録をマーク！スピードと正確さが光るね！",rarity:2,shape:"ribbon",bgColor:"#FFE4E6",bgColor2:"#FB7185",borderColor:"#E11D48",accentColor:"#9F1239",tiltDeg:-2.5,targetMode:"timeattack",artKey:"rocket_best",evaluate:o=>{let e=(o.rewardStickers?.timeAttackNewBestCount||0)>=1||o.timeAttackBestScore>0;return{unlocked:e,progressText:e?`${o.timeAttackBestScore.toLocaleString()}てん`:"タイムアタックに挑戦",current:e?1:0,target:1}}},{id:"timeattack_1000",category:"special",title:"1000てん突破",hint:"タイムアタックで1000てん以上をとろう",comment:"1000てんオーバーのスーパープレイ！ランキング上位もねらえるよ！",rarity:3,shape:"star",bgColor:"#FEF3C7",bgColor2:"#F59E0B",borderColor:"#B45309",accentColor:"#78350F",emblemText:"1000",tiltDeg:2.5,targetMode:"timeattack",artKey:"trophy_1000",evaluate:o=>{let e=o.timeAttackBestScore||0;return{unlocked:e>=1e3,progressText:e>=1e3?`${e.toLocaleString()}てん！`:`いま ${e}てん`,current:Math.min(1e3,e),target:1e3}}},{id:"karuta_10",category:"special",title:"かるた名人",hint:"英語かるたで10まい以上とろう",comment:"10まい以上ゲット！英語かるたの達人だね！",rarity:2,shape:"hexagon",bgColor:"#FFEDD5",bgColor2:"#FB923C",borderColor:"#C2410C",accentColor:"#9A3412",emblemText:"10",tiltDeg:-2,targetMode:"karuta",artKey:"fan_karuta",evaluate:o=>{let e=o.karutaBestCards||0;return{unlocked:e>=10,progressText:e>=10?`ベスト${e}まい`:`いま ${e}/10まい`,current:Math.min(10,e),target:10}}},{id:"accuracy_80",category:"special",title:"せいかい名人",hint:"10もん以上といて正答率80%いじょうにしよう",comment:"正答率80%いじょう！しっかり理解して答えられている証拠だよ！",rarity:2,shape:"circle",bgColor:"#E0F2FE",bgColor2:"#38BDF8",borderColor:"#0369A1",accentColor:"#075985",tiltDeg:2,targetMode:"listening",artKey:"target_80",evaluate:o=>{let e=o.studyRecord.totalAnswers||0,t=e>0?Math.round(o.studyRecord.correctAnswers/e*100):0,s=e>=10&&t>=80;return{unlocked:s,progressText:s?`正答率 ${t}%！`:e<10?`あと${10-e}もん`:`いま ${t}%`,current:s?100:Math.min(99,e<10?e*8:t),target:100}}},{id:"games_10",category:"special",title:"チャレンジ10回",hint:"ミニゲームを合計10かいクリアしよう",comment:"10かいもミニゲームをクリア！楽しみながら英語力がグングン伸びてるよ！",rarity:2,shape:"scallop",bgColor:"#FCE7F3",bgColor2:"#F472B6",borderColor:"#BE185D",accentColor:"#9D174D",tiltDeg:-3,targetMode:"home",artKey:"firework_10",evaluate:o=>{let e=o.studyRecord.gamesCompleted||0;return{unlocked:e>=10,progressText:e>=10?`${e}かいクリア！`:`いま ${e}/10かい`,current:Math.min(10,e),target:10}}},{id:"sticker_half",category:"special",title:"シールコレクター",hint:"ごほうびシールを14まい以上あつめよう",comment:"ごほうび帳の半分以上があつまったよ！コンプリートをめざそう！",rarity:3,shape:"shield",bgColor:"#EDE9FE",bgColor2:"#A78BFA",borderColor:"#6D28D9",accentColor:"#4C1D95",tiltDeg:1.5,artKey:"chest_collector",evaluate:(o,e)=>{let t=e!==void 0?e:Object.keys(o.rewardStickers?.unlocked||{}).filter(a=>a!=="sticker_half").length,s=t>=14;return{unlocked:s,progressText:s?`${t}まい達成！`:`いま ${t}/14まい`,current:Math.min(14,t),target:14}}}];function re(o){return Y.find(e=>e.id===o)}function xe(o){return ae.find(e=>e.id===o)||ae[0]}function ga(o){switch(o){case"star":return'<path d="M50 5 L61 27 L86 30 L68 47 L73 72 L50 60 L27 72 L32 47 L14 30 L39 27 Z" transform="translate(0 7) scale(1 1.04)"/>';case"scallop":return'<path d="M50 6 C57 6 61 11 67 13 C73 15 79 13 84 18 C89 23 87 29 89 35 C91 41 96 45 96 52 C96 59 91 63 89 69 C87 75 89 81 84 86 C79 91 73 89 67 91 C61 93 57 98 50 98 C43 98 39 93 33 91 C27 89 21 91 16 86 C11 81 13 75 11 69 C9 63 4 59 4 52 C4 45 9 41 11 35 C13 29 11 23 16 18 C21 13 27 15 33 13 C39 11 43 6 50 6 Z"/>';case"shield":return'<path d="M50 7 L86 19 V51 C86 73 69 87 50 95 C31 87 14 73 14 51 V19 Z"/>';case"ribbon":return'<path d="M50 7 A36 36 0 1 1 49.9 7 Z M33 73 L24 95 L38 89 L46 96 L48 76 Z M67 73 L76 95 L62 89 L54 96 L52 76 Z"/>';case"hexagon":return'<path d="M50 6 L88 26 V74 L50 94 L12 74 V26 Z"/>';default:return'<circle cx="50" cy="50" r="42"/>'}}function fa(o,e,t){switch(o){case"karuta":return`
        <rect x="26" y="28" width="26" height="34" rx="5" fill="#FFFDF9" stroke="${e}" stroke-width="2.6" transform="rotate(-12 39 45)"/>
        <rect x="44" y="30" width="28" height="36" rx="5" fill="#FFFFFF" stroke="${e}" stroke-width="2.8" transform="rotate(8 58 48)"/>
        <text x="58" y="53" text-anchor="middle" font-size="16" font-weight="800" fill="${e}" font-family="VarelaRound, sans-serif" transform="rotate(8 58 48)">Aa</text>
        <path d="M31 24 L33 29 L38 30 L33 32 L31 37 L29 32 L24 30 L29 29 Z" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
      `;case"memory":return`
        <rect x="25" y="30" width="25" height="34" rx="5" fill="#FEF9C3" stroke="${e}" stroke-width="2.5" transform="rotate(-10 37 47)"/>
        <text x="37" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="${e}" transform="rotate(-10 37 47)">EN</text>
        <rect x="49" y="31" width="25" height="34" rx="5" fill="#FFFFFF" stroke="${e}" stroke-width="2.5" transform="rotate(10 61 48)"/>
        <text x="61" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#EA580C" transform="rotate(10 61 48)">あ</text>
        <circle cx="50" cy="24" r="4.5" fill="#FDE047" stroke="#B45309" stroke-width="1.4"/>
      `;case"spell":return`
        <rect x="24" y="38" width="16" height="18" rx="4" fill="#FFFFFF" stroke="${e}" stroke-width="2.4"/>
        <rect x="42" y="33" width="16" height="18" rx="4" fill="#FEF08A" stroke="${e}" stroke-width="2.4"/>
        <rect x="60" y="38" width="16" height="18" rx="4" fill="#FFFFFF" stroke="${e}" stroke-width="2.4"/>
        <text x="32" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="${e}">A</text>
        <text x="50" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">B</text>
        <text x="68" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="${e}">C</text>
        <line x1="24" y1="64" x2="76" y2="64" stroke="#E05252" stroke-width="2.4" stroke-linecap="round"/>
      `;case"wordpuzzle":return`
        <rect x="24" y="30" width="20" height="20" rx="5" fill="#FFFFFF" stroke="${e}" stroke-width="2.4" transform="rotate(-8 34 40)"/>
        <text x="34" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="${e}" transform="rotate(-8 34 40)">W</text>
        <rect x="54" y="28" width="20" height="20" rx="5" fill="#FEF08A" stroke="${e}" stroke-width="2.4" transform="rotate(8 64 38)"/>
        <text x="64" y="43" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309" transform="rotate(8 64 38)">O</text>
        <rect x="30" y="53" width="20" height="20" rx="5" fill="#BBF7D0" stroke="${e}" stroke-width="2.4" transform="rotate(5 40 63)"/>
        <text x="40" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="${e}" transform="rotate(5 40 63)">R</text>
        <rect x="52" y="53" width="20" height="20" rx="5" fill="#FFFFFF" stroke="${e}" stroke-width="2.4" transform="rotate(-5 62 63)"/>
        <text x="62" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="${e}" transform="rotate(-5 62 63)">D</text>
      `;case"writing":return`
        <rect x="25" y="28" width="44" height="40" rx="6" fill="#FFFFFF" stroke="${e}" stroke-width="2.4"/>
        <line x1="30" y1="40" x2="64" y2="40" stroke="#CBD5E1" stroke-width="1.6"/>
        <line x1="30" y1="50" x2="64" y2="50" stroke="#E05252" stroke-width="2"/>
        <line x1="30" y1="58" x2="64" y2="58" stroke="#CBD5E1" stroke-width="1.6"/>
        <path d="M55 54 L73 30 L80 35 L62 59 L53 61 Z" fill="#FACC15" stroke="#854D0E" stroke-width="2" stroke-linejoin="round"/>
        <path d="M71 33 L78 38" stroke="#EF4444" stroke-width="3"/>
      `;case"listening":return`
        <path d="M30 52 V45 A20 20 0 0 1 70 45 V52" fill="none" stroke="${e}" stroke-width="5.5" stroke-linecap="round"/>
        <rect x="24" y="47" width="11" height="19" rx="5" fill="#FFFFFF" stroke="${e}" stroke-width="2.6"/>
        <rect x="65" y="47" width="11" height="19" rx="5" fill="#FFFFFF" stroke="${e}" stroke-width="2.6"/>
        <path d="M47 56 V40 L58 37 V51" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="44" cy="57" r="4" fill="#F59E0B"/>
        <circle cx="55" cy="52" r="4" fill="#F59E0B"/>
      `;case"timeattack":return`
        <circle cx="50" cy="53" r="21" fill="#FFFFFF" stroke="${e}" stroke-width="3"/>
        <rect x="44" y="25" width="12" height="5" rx="2.5" fill="${e}"/>
        <line x1="50" y1="53" x2="50" y2="40" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
        <line x1="50" y1="53" x2="60" y2="57" stroke="#EA580C" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M68 25 L61 36 H68 L62 46" fill="none" stroke="#FACC15" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      `;case"flashcard":return`
        <rect x="27" y="34" width="42" height="32" rx="6" fill="#E9D5FF" stroke="${e}" stroke-width="2.4" transform="rotate(-7 48 50)"/>
        <rect x="31" y="32" width="42" height="32" rx="6" fill="#FFFFFF" stroke="${e}" stroke-width="2.6" transform="rotate(4 52 48)"/>
        <circle cx="52" cy="48" r="10" fill="#FEF08A" stroke="#D97706" stroke-width="2"/>
        <path d="M47 48 L51 52 L58 44" fill="none" stroke="#15803D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      `;case"crown_game":return`
        <path d="M25 62 L29 36 L41 47 L50 29 L59 47 L71 36 L75 62 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="25" y="61" width="50" height="8" rx="3.5" fill="#F59E0B" stroke="#B45309" stroke-width="2.2"/>
        <circle cx="50" cy="49" r="4" fill="#EF4444"/>
        <circle cx="37" cy="53" r="3" fill="#3B82F6"/>
        <circle cx="63" cy="53" r="3" fill="#10B981"/>
      `;case"sprout":return`
        <path d="M50 70 V42" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
        <path d="M50 47 C36 47 28 36 30 27 C42 27 50 35 50 47 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M50 43 C64 43 72 32 70 23 C58 23 50 31 50 43 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="50" cy="71" rx="16" ry="5" fill="#A16207"/>
      `;case"apple_10":return`
        <path d="M50 31 C40 25 27 33 28 49 C29 63 39 73 50 71 C61 73 71 63 72 49 C73 33 60 25 50 31 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.6"/>
        <path d="M50 31 C52 24 57 20 62 21" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
        <path d="M53 27 C58 22 66 23 65 29 C60 31 55 30 53 27 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
        <text x="50" y="57" text-anchor="middle" font-size="18" font-weight="900" fill="#FFFFFF" font-family="SpaceMono, monospace">${t||"10"}</text>
      `;case"book_30":return`
        <path d="M26 32 C34 29 44 31 50 36 C56 31 66 29 74 32 V65 C66 62 56 64 50 68 C44 64 34 62 26 65 Z" fill="#FFFFFF" stroke="${e}" stroke-width="2.8" stroke-linejoin="round"/>
        <line x1="50" y1="36" x2="50" y2="68" stroke="${e}" stroke-width="2.2"/>
        <text x="50" y="56" text-anchor="middle" font-size="17" font-weight="900" fill="${e}" font-family="SpaceMono, monospace">${t||"30"}</text>
      `;case"star_50":return`
        <polygon points="50,24 57,41 75,43 61,55 65,73 50,64 35,73 39,55 25,43 43,41" fill="#FFFBEB" stroke="${e}" stroke-width="2.6" stroke-linejoin="round"/>
        <text x="50" y="58" text-anchor="middle" font-size="16" font-weight="900" fill="${e}" font-family="SpaceMono, monospace">${t||"50"}</text>
      `;case"medal_100":return`
        <circle cx="50" cy="46" r="22" fill="#FEF08A" stroke="#B45309" stroke-width="3"/>
        <circle cx="50" cy="46" r="16" fill="#FACC15" stroke="#D97706" stroke-width="1.8"/>
        <text x="50" y="52" text-anchor="middle" font-size="15" font-weight="900" fill="#7C2D12" font-family="SpaceMono, monospace">${t||"100"}</text>
      `;case"grad_300":return`
        <polygon points="50,26 78,39 50,51 22,39" fill="#4C1D95" stroke="#2E1065" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M34 45 V57 C34 62 66 62 66 57 V45" fill="#6D28D9" stroke="#2E1065" stroke-width="2.2"/>
        <line x1="74" y1="41" x2="74" y2="57" stroke="#FACC15" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="74" cy="59" r="3" fill="#FACC15"/>
        <text x="50" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="${e}" font-family="SpaceMono, monospace">${t||"300"}</text>
      `;case"wreath":return`
        <circle cx="50" cy="50" r="21" fill="none" stroke="#10B981" stroke-width="6" stroke-dasharray="6 4"/>
        <path d="M40 40 H60 L57 55 C56 60 53 63 50 63 C47 63 44 60 43 55 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.2"/>
        <rect x="45" y="63" width="10" height="6" rx="2" fill="#B45309"/>
      `;case"combo_5":return`
        <path d="M50 22 C60 32 68 42 66 55 C64 66 57 72 50 72 C43 72 36 66 34 55 C32 43 40 33 50 22 Z" fill="#FB923C" stroke="#C2410C" stroke-width="2.6"/>
        <path d="M50 36 C56 43 59 50 58 58 C56 64 53 67 50 67 C47 67 44 64 42 58 C41 50 44 43 50 36 Z" fill="#FEF08A"/>
        <text x="50" y="60" text-anchor="middle" font-size="19" font-weight="900" fill="#9A3412" font-family="SpaceMono, monospace">5</text>
      `;case"combo_10":return`
        <polygon points="56,21 33,52 48,52 42,78 68,45 53,45" fill="#FFFBEB" stroke="#B45309" stroke-width="2.8" stroke-linejoin="round"/>
        <text x="50" y="57" text-anchor="middle" font-size="15" font-weight="900" fill="#9A3412" font-family="SpaceMono, monospace">10</text>
      `;case"hanamaru":return`
        <path d="M50 26 C55 21 63 24 63 31 C70 31 74 39 69 45 C74 51 70 59 63 59 C63 66 55 70 50 65 C45 70 37 66 37 59 C30 59 26 51 31 45 C26 39 30 31 37 31 C37 24 45 21 50 26 Z" fill="#FFFFFF" stroke="#E11D48" stroke-width="3.2"/>
        <circle cx="50" cy="46" r="12" fill="none" stroke="#E11D48" stroke-width="3"/>
        <circle cx="50" cy="46" r="6" fill="none" stroke="#FB7185" stroke-width="2.5"/>
        <text x="50" y="79" text-anchor="middle" font-size="11" font-weight="900" fill="#BE123C">PERFECT</text>
      `;case"diamond_3":return`
        <polygon points="50,24 69,43 50,70 31,43" fill="#FFFFFF" stroke="${e}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="50,24 60,43 50,70 40,43" fill="#BFDBFE"/>
        <line x1="31" y1="43" x2="69" y2="43" stroke="${e}" stroke-width="2"/>
        <text x="50" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="${e}">×3</text>
      `;case"sakura_3":return`
        <g fill="#FFFFFF" stroke="#DB2777" stroke-width="2.2">
          <ellipse cx="50" cy="33" rx="8" ry="12"/>
          <ellipse cx="64" cy="44" rx="8" ry="12" transform="rotate(72 64 44)"/>
          <ellipse cx="59" cy="61" rx="8" ry="12" transform="rotate(144 59 61)"/>
          <ellipse cx="41" cy="61" rx="8" ry="12" transform="rotate(216 41 61)"/>
          <ellipse cx="36" cy="44" rx="8" ry="12" transform="rotate(288 36 44)"/>
        </g>
        <circle cx="50" cy="49" r="9" fill="#FDE047" stroke="#DB2777" stroke-width="2"/>
        <text x="50" y="54" text-anchor="middle" font-size="12" font-weight="900" fill="#9D174D">3</text>
      `;case"rainbow_7":return`
        <path d="M24 58 A26 26 0 0 1 76 58" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
        <path d="M30 58 A20 20 0 0 1 70 58" fill="none" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
        <path d="M36 58 A14 14 0 0 1 64 58" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
        <text x="50" y="65" text-anchor="middle" font-size="16" font-weight="900" fill="${e}" font-family="SpaceMono, monospace">7DAYS</text>
      `;case"clock_10":return`
        <circle cx="50" cy="52" r="20" fill="#FFFFFF" stroke="${e}" stroke-width="3"/>
        <circle cx="34" cy="34" r="6" fill="#FACC15" stroke="${e}" stroke-width="2.2"/>
        <circle cx="66" cy="34" r="6" fill="#FACC15" stroke="${e}" stroke-width="2.2"/>
        <line x1="50" y1="52" x2="50" y2="40" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
        <line x1="50" y1="52" x2="60" y2="52" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
        <circle cx="50" cy="52" r="3" fill="${e}"/>
      `;case"rocket_best":return`
        <path d="M50 22 C60 30 63 45 61 60 H39 C37 45 40 30 50 22 Z" fill="#FFFFFF" stroke="${e}" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="50" cy="43" r="6" fill="#38BDF8" stroke="${e}" stroke-width="2"/>
        <path d="M39 52 L29 61 L39 61 Z" fill="#F59E0B" stroke="${e}" stroke-width="2"/>
        <path d="M61 52 L71 61 L61 61 Z" fill="#F59E0B" stroke="${e}" stroke-width="2"/>
        <path d="M44 62 L50 74 L56 62 Z" fill="#FACC15" stroke="#EA580C" stroke-width="1.8"/>
      `;case"trophy_1000":return`
        <path d="M34 32 H66 L62 52 C61 59 56 63 50 63 C44 63 39 59 38 52 Z" fill="#FFFBEB" stroke="#B45309" stroke-width="2.6"/>
        <path d="M34 36 C25 36 25 49 36 50" fill="none" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M66 36 C75 36 75 49 64 50" fill="none" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>
        <rect x="46" y="62" width="8" height="7" fill="#B45309"/>
        <rect x="38" y="68" width="24" height="6" rx="2.5" fill="#78350F"/>
        <text x="50" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#B45309">1000</text>
      `;case"fan_karuta":return`
        <path d="M50 68 L24 44 C32 30 68 30 76 44 Z" fill="#FFFFFF" stroke="${e}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M50 68 L36 35 M50 68 L50 32 M50 68 L64 35" stroke="#F59E0B" stroke-width="2"/>
        <circle cx="50" cy="48" r="8" fill="#EF4444"/>
        <text x="50" y="52" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">10</text>
      `;case"target_80":return`
        <circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke="#EF4444" stroke-width="3.5"/>
        <circle cx="50" cy="50" r="14" fill="#FEE2E2" stroke="#EF4444" stroke-width="3"/>
        <circle cx="50" cy="50" r="6" fill="#EF4444"/>
        <line x1="68" y1="30" x2="52" y2="48" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>
        <polygon points="65,27 72,26 71,33" fill="#FACC15" stroke="#1E3A8A" stroke-width="1.4"/>
      `;case"firework_10":return`
        <g stroke-linecap="round" stroke-width="3.4">
          <line x1="50" y1="50" x2="50" y2="25" stroke="#EF4444"/>
          <line x1="50" y1="50" x2="70" y2="33" stroke="#F59E0B"/>
          <line x1="50" y1="50" x2="74" y2="55" stroke="#10B981"/>
          <line x1="50" y1="50" x2="62" y2="73" stroke="#3B82F6"/>
          <line x1="50" y1="50" x2="38" y2="73" stroke="#8B5CF6"/>
          <line x1="50" y1="50" x2="26" y2="55" stroke="#EC4899"/>
          <line x1="50" y1="50" x2="30" y2="33" stroke="#FACC15"/>
        </g>
        <circle cx="50" cy="50" r="9" fill="#FFFFFF" stroke="${e}" stroke-width="2.4"/>
        <text x="50" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="${e}">10</text>
      `;default:return`
        <rect x="27" y="42" width="46" height="27" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2.6"/>
        <path d="M25 43 C25 32 34 27 50 27 C66 27 75 32 75 43 Z" fill="#FBBF24" stroke="#78350F" stroke-width="2.6"/>
        <rect x="45" y="42" width="10" height="12" rx="2.5" fill="#FEF08A" stroke="#78350F" stroke-width="2"/>
        <path d="M36 22 L38 26 L42 27 L38 29 L36 33 L34 29 L30 27 L34 26 Z" fill="#FFFFFF"/>
        <path d="M67 21 L68.5 24 L72 25 L68.5 26.5 L67 30 L65.5 26.5 L62 25 L65.5 24 Z" fill="#FEF08A"/>
      `}}function fe(o,e,t=88){let s=`stk_g_${o.id}`,a=`stk_s_${o.id}`,i=ga(o.shape);return e?`
    <svg class="reward-sticker-svg is-unlocked" viewBox="0 0 100 100" width="${t}" height="${t}" aria-hidden="true">
      <defs>
        <linearGradient id="${s}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${o.bgColor}"/>
          <stop offset="100%" stop-color="${o.bgColor2}"/>
        </linearGradient>
        <linearGradient id="${a}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <!-- White die-cut vinyl sticker outline -->
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round">
        ${i}
      </g>
      <!-- Main colored sticker body -->
      <g fill="url(#${s})" stroke="${o.borderColor}" stroke-width="3" stroke-linejoin="round">
        ${i}
      </g>
      <!-- Glossy top highlight -->
      <ellipse cx="47" cy="28" rx="24" ry="11" fill="url(#${a})"/>
      <!-- Center illustration emblem -->
      ${fa(o.artKey,o.accentColor,o.emblemText)}
      <!-- Rare sparkle accents -->
      ${o.rarity>=2?'<path d="M18 22 L20 26 L24 27.5 L20 29 L18 33 L16 29 L12 27.5 L16 26 Z" fill="#FFFFFF" opacity="0.9"/>':""}
      ${o.rarity>=3?'<path d="M83 18 L85 22 L89 23.5 L85 25 L83 29 L81 25 L77 23.5 L81 22 Z" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.8"/>':""}
    </svg>
  `:`
      <svg class="reward-sticker-svg is-silhouette" viewBox="0 0 100 100" width="${t}" height="${t}" aria-hidden="true">
        <g fill="rgba(148, 163, 184, 0.14)" stroke="rgba(100, 116, 139, 0.48)" stroke-width="3" stroke-dasharray="6 5">
          ${i}
        </g>
        <text x="50" y="59" text-anchor="middle" font-size="28" font-weight="800" fill="rgba(100, 116, 139, 0.45)" font-family="VarelaRound, sans-serif">?</text>
      </svg>
    `}var bt=new Map;for(let o of $)bt.has(o.illustrationKey)||bt.set(o.illustrationKey,o.category);function ba(o){let e=bt.get(o);return e?`assets/cards/${e}/${o}.webp`:"assets/cards/food/apple.webp"}function j(o,e){return`<img class="word-art-img" src="${ba(o)}" alt="" loading="lazy" decoding="async" />`}function q(o){let{word:e,mode:t,revealed:s=!1,compact:a=!1,customText:i,showPlaceholderSlots:r}=o,n=i!==void 0?i:e,l=e.length,d=a?220:320,u=68,h=a?l>24?11.5:l>18?14:l>13?17:l>10?21:l>8?25:32:l>24?15:l>18?18:l>13?21:l>10?24:l>8?29:36,p=48,m=Number((p-h*.54).toFixed(1)),b=Number((p-h*.78).toFixed(1)),x=Number((p+h*.28).toFixed(1)),f="";if(i!==void 0){let _=be(n),v=r??e.length,D=Math.max(0,v-n.length),A=D>0?" "+"·".repeat(D):"";f=`
      <text x="${d/2}" y="${p}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif"
        font-size="${h}" font-weight="400" letter-spacing="1.5" fill="#2A2438">
        <tspan fill="#2A2438">${_}</tspan><tspan fill="#CBD5E1">${be(A)}</tspan>
      </text>`}else if(t==="answer"||s)f=`
      <text x="${d/2}" y="${p}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif"
        font-size="${h}" font-weight="400" letter-spacing="1" fill="#2A2438">${be(n)}</text>`;else if(t==="hint"){let _=n.split(""),v=_[0]||"",D=_.slice(1).map(A=>A===" "?" ":"_").join("");f=`
      <text x="${d/2}" y="${p}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif"
        font-size="${h}" font-weight="400" letter-spacing="1.5">
        <tspan fill="#C2410C">${be(v)}</tspan><tspan fill="#94A3B8" font-size="${Math.round(h*.85)}">${be(D)}</tspan>
      </text>`}else f=`
      <text x="${d/2}" y="${p-4}" text-anchor="middle" dominant-baseline="alphabetic"
        font-family="'Hiragino Maru Gothic ProN', 'Yu Gothic UI', sans-serif"
        font-size="${a?11:12}" font-weight="700" fill="#94A3B8">タップして答えを見る</text>`;return`
    <svg class="four-line-svg ${a?"is-compact":""}" viewBox="0 0 ${d} ${u}" preserveAspectRatio="xMidYMid meet" aria-label="${be(e)}">
      <!-- Subtle soft band between x-height and baseline -->
      <rect x="6" y="${m}" width="${d-12}" height="${p-m}" fill="#F8FAFC" opacity="0.85" rx="2" />
      <!-- Line 1: Top / Ascender line -->
      <line x1="6" y1="${b}" x2="${d-6}" y2="${b}" stroke="#94A3B8" stroke-width="1.15" />
      <!-- Line 2: Middle / x-height line (dashed) -->
      <line x1="6" y1="${m}" x2="${d-6}" y2="${m}" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="4 3" />
      <!-- Line 3: Baseline (prominent red-coral line) -->
      <line x1="6" y1="${p}" x2="${d-6}" y2="${p}" stroke="#E05252" stroke-width="1.8" />
      <!-- Line 4: Bottom / Descender line -->
      <line x1="6" y1="${x}" x2="${d-6}" y2="${x}" stroke="#CBD5E1" stroke-width="1.1" />
      ${f}
    </svg>
  `}function be(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var I='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';function ss(o){let{word:e,fourLineMode:t,revealed:s=!1,studied:a=!1,showJapanese:i=!0,showFourLine:r=!0,showSpeaker:n=!0,hideWordTitle:l=!1,extraClass:d=""}=o,u=le[e.category],h=!l&&(t==="answer"||s);return`
    <article class="vocab-card ${d}" data-word-id="${e.id}" style="--cat-color:${u.color}; --cat-bg:${u.softBg}">
      <div class="vocab-card-top">
        <span class="vocab-cat-pill">${u.labelJa}</span>
        ${a?'<span class="vocab-studied-dot" title="学習済み">★</span>':""}
        ${n?`<button type="button" class="vocab-speak-btn" data-action="speak" data-word-id="${e.id}" aria-label="発音を聴く" title="発音を聴く">${I}</button>`:""}
      </div>

      <div class="vocab-card-art">
        ${j(e.illustrationKey,e)}
      </div>

      <div class="vocab-card-labels">
        <div class="vocab-en-label ${h?"":"is-masked"}">
          ${h?g(e.en):"？？？"}
        </div>
        ${i?`<div class="vocab-ja-label">${g(e.ja)}</div>`:""}
      </div>

      ${r?`<div class="vocab-fourline-box" data-action="reveal" data-word-id="${e.id}" title="タップして答えを確認">
              ${q({word:e.en,mode:t,revealed:s,compact:!0})}
            </div>`:""}
    </article>
  `}function as(o,e,t,s,a){let i=le[o.category],r=e==="answer"||t;return`
    <div class="modal-backdrop" data-action="close-modal">
      <div class="enlarged-modal" role="dialog" aria-modal="true" aria-label="${g(o.en)} カード拡大">
        <div class="enlarged-modal-header">
          <div class="enlarged-badges">
            <span class="badge-cat" style="background:${i.softBg}; color:${i.color}">${i.labelJa}</span>
            <span class="badge-meta">${N[se(o.grade)]}</span>
            <span class="badge-meta">${es[o.stage]}</span>
          </div>
          <button type="button" class="icon-close-btn" data-action="close-modal" aria-label="とじる">✕</button>
        </div>

        <div class="enlarged-square-card" style="--cat-color:${i.color}; --cat-bg:${i.softBg}">
          <div class="enlarged-art">
            ${j(o.illustrationKey,o)}
          </div>

          <div class="enlarged-word-row">
            <div class="enlarged-texts">
              <div class="enlarged-en">${r?g(o.en):"？？？"}</div>
              <div class="enlarged-ja">${g(o.ja)}</div>
              <div class="enlarged-phonetic">${r?`発音のめやす：${g(o.phonetic)}`:"タップして答えをたしかめよう"}</div>
            </div>
            <button type="button" class="btn-speak-large" data-action="modal-speak" data-word-id="${o.id}">
              ${I}
              <span>発音を聴く</span>
            </button>
          </div>

          <div class="enlarged-fourline-wrap" data-action="modal-reveal">
            <div class="fourline-caption">
              <span>4線とつづり</span>
              <span class="fourline-hint-tip">${r?"赤の線（ベースライン）をみてみよう":"タップで答えを表示"}</span>
            </div>
            ${q({word:o.en,mode:e,revealed:t,compact:!1})}
          </div>
        </div>

        <div class="enlarged-mode-bar">
          <span class="mode-bar-label">4線表示：</span>
          <div class="segmented-control">
            <button type="button" class="seg-btn ${e==="answer"?"is-active":""}" data-action="modal-mode" data-mode="answer">答えあり</button>
            <button type="button" class="seg-btn ${e==="hint"?"is-active":""}" data-action="modal-mode" data-mode="hint">ヒント</button>
            <button type="button" class="seg-btn ${e==="hidden"?"is-active":""}" data-action="modal-mode" data-mode="hidden">答えなし</button>
          </div>
        </div>

        <div class="enlarged-nav-bar">
          <button type="button" class="btn-secondary" data-action="modal-prev">◀ まえのカード</button>
          <span class="enlarged-counter">${s+1} / ${a}</span>
          <button type="button" class="btn-secondary" data-action="modal-next">つぎのカード ▶</button>
        </div>
      </div>
    </div>
  `}function g(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function is(o={}){let e=null,t=null,s=null,a=!!o.muted;try{let n=o.muteStorageKey?localStorage.getItem(o.muteStorageKey):null;n!==null&&(a=n==="1")}catch{}let i=()=>{t&&e&&(t.gain.value=a?0:o.bgmVolume??.22),s&&e&&(s.gain.value=a?0:o.sfxVolume??.55)},r=()=>{try{o.muteStorageKey&&localStorage.setItem(o.muteStorageKey,a?"1":"0")}catch{}};return{get context(){return e},get bgmGain(){return t},get sfxGain(){return s},unlock(){if(!e){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;e=new n,t=e.createGain(),t.connect(e.destination),s=e.createGain(),s.connect(e.destination),i()}e.state==="suspended"&&e.resume()},isMuted:()=>a,toggleMute(){return a=!a,i(),r(),a},setMuted(n){a=n,i(),r()}}}var va=/albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|espeak/i;function ya(o){let e=(o.lang||"").toLowerCase().replace("_","-");if(!e.startsWith("en"))return-1;let t=o.name||"";if(va.test(t))return 1;let s=10;return e==="en-us"?s+=40:e==="en-gb"?s+=34:e==="en-au"||e==="en-ca"?s+=24:s+=12,/premium|enhanced|natural|neural|siri/i.test(t)&&(s+=35),/google us english|google uk english/i.test(t)&&(s+=32),/\b(samantha|daniel|karen|ava|allison|nicky|alex|moira|aria|jenny|guy|ana|sonia|ryan)\b/i.test(t)&&(s+=26),o.localService===!1&&(s+=8),o.default&&(s+=4),s}var vt=class{audio;bgmLoaded=!1;bgmEnabled=!0;unlocked=!1;speechUnlocked=!1;preferredVoice=null;speechAvailable=!1;activeUtterance=null;speakDelayTimer=null;speakIndicatorTimer=null;activeSpeakEls=new Set;constructor(){this.audio=is({bgmVolume:.24,sfxVolume:.58,muteStorageKey:"ewc_muted",defaultSfxMinGapMs:30}),this.initSpeech()}initSpeech(){if(typeof window>"u"||!("speechSynthesis"in window)){this.speechAvailable=!1;return}this.speechAvailable=!0;let e=()=>this.refreshPreferredVoice();e();try{window.speechSynthesis.addEventListener?.("voiceschanged",e),"onvoiceschanged"in window.speechSynthesis&&!window.speechSynthesis.onvoiceschanged&&(window.speechSynthesis.onvoiceschanged=e)}catch{}}refreshPreferredVoice(){if(this.speechAvailable)try{let e=window.speechSynthesis.getVoices();if(!e||e.length===0)return;let t=null,s=-1;for(let a of e){let i=ya(a);i>s&&(s=i,t=a)}t&&(this.preferredVoice=t)}catch{}}async unlockAndStartBgm(){if(!this.unlocked){this.unlocked=!0;try{await this.audio.unlock()}catch{}}if(!this.speechUnlocked&&this.speechAvailable){this.speechUnlocked=!0,this.refreshPreferredVoice();try{window.speechSynthesis.paused&&window.speechSynthesis.resume();let e=new SpeechSynthesisUtterance("");e.volume=0,e.lang=this.preferredVoice?.lang||"en-US",window.speechSynthesis.speak(e)}catch{}}if(!this.bgmLoaded){this.bgmLoaded=!0;try{await this.audio.load({bgm:"assets/audio/bgm.mp3"})}catch{}}if(this.bgmEnabled&&!this.audio.isMuted())try{this.audio.playBgm("bgm",{loop:!0,volume:.24,fadeMs:600})}catch{}}setMuted(e){if(this.audio.setMuted(e),e)this.stopSpeech();else if(this.unlocked&&this.bgmEnabled&&this.bgmLoaded)try{this.audio.playBgm("bgm",{loop:!0,volume:.24,fadeMs:300})}catch{}}isMuted(){return this.audio.isMuted()}toggleMute(){let e=!this.audio.isMuted();return this.setMuted(e),e}setBgmEnabled(e){this.bgmEnabled=e,e?this.unlocked&&!this.audio.isMuted()&&this.bgmLoaded&&this.audio.playBgm("bgm",{loop:!0,volume:.24,fadeMs:400}):this.audio.stopBgm(250)}isBgmEnabled(){return this.bgmEnabled}getActiveVoiceName(){return this.preferredVoice?.name||""}stopSpeech(){if(this.speakDelayTimer!==null&&(window.clearTimeout(this.speakDelayTimer),this.speakDelayTimer=null),this.clearSpeakingVisuals(),this.activeUtterance=null,this.duckBgm(!1),this.speechAvailable)try{window.speechSynthesis.cancel()}catch{}}setSpeakingVisuals(e,t=1100){this.clearSpeakingVisuals(),e&&e.isConnected&&(e.classList.add("is-speaking"),this.activeSpeakEls.add(e)),this.speakIndicatorTimer=window.setTimeout(()=>{this.clearSpeakingVisuals()},t)}clearSpeakingVisuals(){this.speakIndicatorTimer!==null&&(window.clearTimeout(this.speakIndicatorTimer),this.speakIndicatorTimer=null),this.activeSpeakEls.forEach(e=>{try{e.classList.remove("is-speaking")}catch{}}),this.activeSpeakEls.clear()}duckBgm(e){let t=this.audio.context,s=this.audio.bgmGain;if(!(!t||!s))try{let a=e?.08:.24;s.gain.cancelScheduledValues(t.currentTime),s.gain.setTargetAtTime(a,t.currentTime,.06)}catch{}}speakWord(e,t=.88){let s=typeof t=="number"?{rate:t}:t,a=s.rate??.88,i=s.delayMs??0,r=s.triggerEl??null;if(this.audio.isMuted())return;let n=e.trim();if(!n)return;this.speakDelayTimer!==null&&(window.clearTimeout(this.speakDelayTimer),this.speakDelayTimer=null);let l=Math.max(950,Math.min(2400,n.length*145+450)),d=()=>{if(this.speakDelayTimer=null,!this.audio.isMuted()){if(this.setSpeakingVisuals(r,l),!this.speechAvailable){this.playSfx("tap");return}this.preferredVoice||this.refreshPreferredVoice();try{window.speechSynthesis.cancel(),window.speechSynthesis.paused&&window.speechSynthesis.resume();let u=new SpeechSynthesisUtterance(n);u.lang=this.preferredVoice?.lang||"en-US",this.preferredVoice&&(u.voice=this.preferredVoice),u.rate=a,u.pitch=1.02,u.volume=1,u.onstart=()=>{this.duckBgm(!0),this.setSpeakingVisuals(r,Math.max(l,2200))};let h=()=>{this.activeUtterance===u&&(this.activeUtterance=null,this.duckBgm(!1),this.clearSpeakingVisuals())};u.onend=h,u.onerror=h,this.activeUtterance=u,window.speechSynthesis.speak(u)}catch{this.duckBgm(!1),this.playSfx("tap")}}};i>0?(this.setSpeakingVisuals(r,i+l),this.speakDelayTimer=window.setTimeout(d,i)):d()}playSfx(e){if(this.audio.isMuted())return;let t=this.audio.context,s=this.audio.sfxGain;if(!t||!s)return;t.state==="suspended"&&t.resume().catch(()=>{});let a=t.currentTime;try{switch(e){case"tap":this.tone(t,s,560,720,a,.05,"sine",.14);break;case"flip":this.tone(t,s,330,580,a,.085,"triangle",.15),this.tone(t,s,520,680,a+.03,.06,"sine",.09);break;case"reveal":this.tone(t,s,523.25,659.25,a,.09,"sine",.17),this.tone(t,s,659.25,783.99,a+.06,.12,"sine",.16);break;case"correct":this.tone(t,s,523.25,523.25,a,.11,"triangle",.22),this.tone(t,s,659.25,659.25,a+.065,.12,"triangle",.24),this.tone(t,s,783.99,783.99,a+.13,.16,"sine",.24),this.tone(t,s,1046.5,1046.5,a+.19,.24,"sine",.19);break;case"combo":this.tone(t,s,587.33,587.33,a,.08,"triangle",.22),this.tone(t,s,739.99,739.99,a+.055,.09,"triangle",.23),this.tone(t,s,880,880,a+.11,.11,"sine",.24),this.tone(t,s,1174.66,1174.66,a+.165,.22,"sine",.22),this.tone(t,s,1479.98,1479.98,a+.21,.2,"sine",.12);break;case"wrong":this.tone(t,s,330,260,a,.11,"sine",.18),this.tone(t,s,255,196,a+.11,.16,"triangle",.17);break;case"clear":{[523.25,659.25,783.99,1046.5].forEach((r,n)=>{this.tone(t,s,r,r,a+n*.085,.24,"triangle",.22),this.tone(t,s,r*2,r*2,a+n*.085,.16,"sine",.07)});break}case"fanfare":{let i=[[523.25,0,.13],[659.25,.11,.13],[783.99,.22,.13],[1046.5,.34,.22],[880,.52,.14],[987.77,.64,.14],[1046.5,.77,.52]];for(let[n,l,d]of i)this.tone(t,s,n,n,a+l,d,"triangle",.24),this.tone(t,s,n*2,n*2,a+l,d*.85,"sine",.08);let r=[523.25,659.25,783.99,1318.51];for(let n of r)this.tone(t,s,n,n,a+.77,.56,"sine",.12);this.tone(t,s,1600,2200,a+.36,.07,"sine",.08),this.tone(t,s,1800,2500,a+.82,.09,"sine",.09);break}case"stamp":{this.tone(t,s,220,92,a,.085,"sine",.28),this.tone(t,s,380,180,a,.05,"triangle",.16),this.tone(t,s,587.33,587.33,a+.07,.11,"triangle",.21),this.tone(t,s,880,880,a+.13,.14,"sine",.23),this.tone(t,s,1174.66,1174.66,a+.19,.24,"sine",.21),this.tone(t,s,1760,2093,a+.24,.12,"sine",.09);break}case"sticker":{this.tone(t,s,280,560,a,.065,"sine",.24),this.tone(t,s,523.25,523.25,a+.06,.12,"triangle",.21),this.tone(t,s,659.25,659.25,a+.115,.13,"triangle",.22),this.tone(t,s,783.99,783.99,a+.17,.15,"sine",.23),this.tone(t,s,1046.5,1046.5,a+.23,.26,"sine",.22),this.tone(t,s,1318.51,1567.98,a+.29,.24,"sine",.14),this.tone(t,s,2093,2637,a+.34,.12,"sine",.08);break}}}catch{}}playComboSfx(e){if(e<=1){this.playSfx("correct");return}if(this.audio.isMuted())return;let t=this.audio.context,s=this.audio.sfxGain;if(!t||!s)return;t.state==="suspended"&&t.resume().catch(()=>{});let a=t.currentTime,i=Math.min(7,e-1),r=Math.pow(2,i/12),n=e===3||e===5||e===10||e>10&&e%5===0;try{if([523.25,659.25,783.99,1046.5].forEach((d,u)=>{let h=d*r;this.tone(t,s,h,h,a+u*.055,u===3?.24:.11,u<2?"triangle":"sine",.21)}),n){let d=1318.51*r,u=1567.98*r;this.tone(t,s,d,d,a+.21,.22,"sine",.18),this.tone(t,s,u,u,a+.27,.26,"sine",.15),this.tone(t,s,1800,2400,a+.24,.09,"sine",.08)}}catch{}}tone(e,t,s,a,i,r,n,l){let d=e.createOscillator(),u=e.createGain();d.type=n,d.frequency.setValueAtTime(s,i),s!==a&&d.frequency.exponentialRampToValueAtTime(Math.max(40,a),i+r),u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(l,i+.012),u.gain.exponentialRampToValueAtTime(1e-4,i+r),d.connect(u),u.connect(t),d.start(i),d.stop(i+r+.025)}},c=new vt;var ce=["#F59E0B","#EF4444","#3B82F6","#10B981","#EC4899","#8B5CF6","#FACC15","#06B6D4"],ka=`
<svg class="celebration-trophy-svg" viewBox="0 0 140 140" width="124" height="124" aria-hidden="true">
  <defs>
    <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="45%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <linearGradient id="trophyShine" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="trophyBase" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#92400E"/>
      <stop offset="50%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </linearGradient>
  </defs>
  <!-- Background glow -->
  <circle cx="70" cy="68" r="56" fill="#FEF3C7" opacity="0.72"/>
  <!-- Handles -->
  <path d="M38 36 C18 36, 18 68, 42 70" fill="none" stroke="#EAB308" stroke-width="8" stroke-linecap="round"/>
  <path d="M102 36 C122 36, 122 68, 98 70" fill="none" stroke="#EAB308" stroke-width="8" stroke-linecap="round"/>
  <!-- Cup body -->
  <path d="M36 28 H104 L97 72 C95 86, 84 95, 70 95 C56 95, 45 86, 43 72 Z" fill="url(#trophyGold)" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
  <!-- Cup rim -->
  <rect x="33" y="23" width="74" height="9" rx="4.5" fill="#FDE047" stroke="#B45309" stroke-width="2.5"/>
  <!-- Gloss highlight -->
  <path d="M46 36 H57 L54 74 C53 81, 56 85, 59 87 C51 85, 47 79, 46 71 Z" fill="url(#trophyShine)"/>
  <!-- Star emblem on cup -->
  <polygon points="70,42 74.5,52 85,53.2 77,60.4 79.3,70.8 70,65.5 60.7,70.8 63,60.4 55,53.2 65.5,52" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8" stroke-linejoin="round"/>
  <!-- Stem -->
  <rect x="63" y="94" width="14" height="16" rx="3" fill="url(#trophyGold)" stroke="#B45309" stroke-width="2.5"/>
  <!-- Pedestal -->
  <rect x="44" y="109" width="52" height="14" rx="5" fill="url(#trophyBase)" stroke="#78350F" stroke-width="2.5"/>
  <rect x="54" y="113" width="32" height="6" rx="2.5" fill="#FDE68A"/>
  <!-- Sparkle stars -->
  <g fill="#F59E0B">
    <path d="M22 20 L24 25 L29 27 L24 29 L22 34 L20 29 L15 27 L20 25 Z"/>
    <path d="M118 22 L119.8 26.2 L124 28 L119.8 29.8 L118 34 L116.2 29.8 L112 28 L116.2 26.2 Z"/>
    <path d="M114 88 L115.5 91.5 L119 93 L115.5 94.5 L114 98 L112.5 94.5 L109 93 L112.5 91.5 Z"/>
  </g>
</svg>
`,yt=class{overlayEl=null;canvas=null;ctx=null;rafId=0;resizeHandler=null;keyHandler=null;rockets=[];sparks=[];confetti=[];spawnTimer=0;lastTime=0;width=800;height=600;dismissListeners=[];isOpen(){return this.overlayEl!==null}onDismissOnce(e){if(!this.overlayEl){e();return}this.dismissListeners.push(e)}show(e){this.dismiss(!0);let t=document.createElement("div");t.className="celebration-overlay",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label",e.title);let s=e.stats&&e.stats.length>0?`<div class="celebration-stats">
            ${e.stats.map(a=>`
              <div class="celebration-stat-chip">
                <span>${g(a.label)}</span>
                <strong>${g(a.value)}</strong>
              </div>`).join("")}
          </div>`:"";if(t.innerHTML=`
      <canvas class="celebration-canvas" aria-hidden="true"></canvas>
      <div class="celebration-card">
        <div class="celebration-badge">${g(e.badgeText||"★ PERFECT CLEAR ★")}</div>
        <div class="celebration-trophy-wrap">${ka}</div>
        <h2 class="celebration-title">${g(e.title)}</h2>
        <p class="celebration-subtitle">${g(e.subtitle)}</p>
        ${s}
        <div class="celebration-actions">
          ${e.primaryLabel?`<button type="button" class="btn-primary btn-lg" data-cel-action="primary">${g(e.primaryLabel)}</button>`:""}
          <button type="button" class="${e.primaryLabel?"btn-secondary":"btn-primary btn-lg"}" data-cel-action="close">${g(e.secondaryLabel||"とじる")}</button>
        </div>
      </div>
    `,document.body.appendChild(t),this.overlayEl=t,c.playSfx("fanfare"),t.addEventListener("click",a=>{let i=a.target,r=i?.closest("[data-cel-action]");if(r){let n=r.dataset.celAction;c.playSfx("tap"),this.dismiss(),n==="primary"?e.onPrimary?.():(e.onSecondary?.(),e.onClose?.());return}(i===t||i?.classList.contains("celebration-canvas"))&&(c.playSfx("tap"),this.dismiss(),e.onClose?.())}),this.keyHandler=a=>{a.key==="Escape"&&(a.preventDefault(),this.dismiss(),e.onClose?.())},window.addEventListener("keydown",this.keyHandler),this.canvas=t.querySelector(".celebration-canvas"),this.canvas){this.setupCanvas(),this.resizeHandler=()=>this.setupCanvas(),window.addEventListener("resize",this.resizeHandler),this.seedInitialBurst(),this.lastTime=performance.now();let a=i=>{if(!this.overlayEl)return;let r=Math.min(.05,Math.max(.001,(i-this.lastTime)/1e3));this.lastTime=i,this.step(r),this.draw(),this.rafId=requestAnimationFrame(a)};this.rafId=requestAnimationFrame(a)}}dismiss(e=!1){let t=this.overlayEl!==null;this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.resizeHandler&&(window.removeEventListener("resize",this.resizeHandler),this.resizeHandler=null),this.keyHandler&&(window.removeEventListener("keydown",this.keyHandler),this.keyHandler=null),this.overlayEl&&(this.overlayEl.remove(),this.overlayEl=null),this.canvas=null,this.ctx=null,this.rockets=[],this.sparks=[],this.confetti=[],t&&!e&&this.dismissListeners.length>0&&this.dismissListeners.splice(0).forEach(a=>{try{a()}catch{}})}setupCanvas(){if(!this.canvas)return;let e=Math.min(window.devicePixelRatio||1,2);this.width=window.innerWidth||800,this.height=window.innerHeight||600,this.canvas.width=Math.round(this.width*e),this.canvas.height=Math.round(this.height*e);let t=this.canvas.getContext("2d");t&&(t.setTransform(e,0,0,e,0,0),this.ctx=t)}seedInitialBurst(){this.rockets=[],this.sparks=[],this.confetti=[],this.spawnTimer=.25,this.explodeAt(this.width*.22,this.height*.28),this.explodeAt(this.width*.78,this.height*.26),this.explodeAt(this.width*.5,this.height*.18);let e=Math.min(70,Math.max(36,Math.round(this.width/16)));for(let t=0;t<e;t++)this.confetti.push({x:Math.random()*this.width,y:-Math.random()*this.height*.6,vx:(Math.random()-.5)*65,vy:85+Math.random()*110,w:7+Math.random()*6,h:4+Math.random()*4,angle:Math.random()*Math.PI*2,vAngle:(Math.random()-.5)*8,color:ce[t%ce.length]})}launchRocket(){let e=ce[Math.floor(Math.random()*ce.length)],t=this.width*(.14+Math.random()*.72),s=this.height*(.16+Math.random()*.34);this.rockets.push({x:t,y:this.height+10,vx:(Math.random()-.5)*40,vy:-(480+Math.random()*180),targetY:s,color:e,exploded:!1})}explodeAt(e,t,s){let a=s||ce[Math.floor(Math.random()*ce.length)],i=ce[Math.floor(Math.random()*ce.length)],r=34;for(let n=0;n<r;n++){let l=Math.PI*2*n/r+(Math.random()-.5)*.18,d=70+Math.random()*190;this.sparks.push({x:e,y:t,vx:Math.cos(l)*d,vy:Math.sin(l)*d,alpha:1,decay:.7+Math.random()*.65,size:2.6+Math.random()*2.8,color:n%3===0?i:a,gravity:165})}}step(e){this.spawnTimer-=e,this.spawnTimer<=0&&this.rockets.length<4&&(this.launchRocket(),this.spawnTimer=.5+Math.random()*.55);for(let t of this.rockets)t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=120*e,(t.y<=t.targetY||t.vy>=-40)&&(t.exploded=!0,this.explodeAt(t.x,t.y,t.color));this.rockets=this.rockets.filter(t=>!t.exploded);for(let t of this.sparks)t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=Math.pow(.28,e),t.vy=t.vy*Math.pow(.28,e)+t.gravity*e,t.alpha-=t.decay*e;this.sparks=this.sparks.filter(t=>t.alpha>.02);for(let t of this.confetti)t.x+=t.vx*e+Math.sin(t.angle*.7)*18*e,t.y+=t.vy*e,t.angle+=t.vAngle*e,t.y>this.height+20&&(t.y=-15,t.x=Math.random()*this.width)}draw(){let e=this.ctx;if(e){e.clearRect(0,0,this.width,this.height);for(let t of this.rockets)e.save(),e.fillStyle=t.color,e.beginPath(),e.arc(t.x,t.y,3.2,0,Math.PI*2),e.fill(),e.restore();for(let t of this.sparks)e.save(),e.globalAlpha=Math.max(0,Math.min(1,t.alpha)),e.fillStyle=t.color,e.beginPath(),e.arc(t.x,t.y,t.size,0,Math.PI*2),e.fill(),e.restore();for(let t of this.confetti)e.save(),e.translate(t.x,t.y),e.rotate(t.angle),e.fillStyle=t.color,e.globalAlpha=.88,e.fillRect(-t.w*.5,-t.h*.5,t.w,t.h),e.restore()}}},w=new yt;async function rs(o,e){try{let t=localStorage.getItem(o);return t?JSON.parse(t):e}catch{return e}}async function os(o,e){try{localStorage.setItem(o,JSON.stringify(e))}catch{}}function ns(o,e={}){let t=()=>{try{for(let[i,r]of Object.entries(o()))localStorage.setItem(i,JSON.stringify(r))}catch{}},s=window.setInterval(t,e.intervalMs??12e3),a=t;return document.addEventListener("visibilitychange",a),window.addEventListener("pagehide",a),()=>{window.clearInterval(s),document.removeEventListener("visibilitychange",a),window.removeEventListener("pagehide",a)}}var wt="ewc_progress_v1",ds="ewc_time_attack_ranking_v1",hs="ewc_daily_stamps_v1",us="ewc_study_record_v1",ps="ewc_reward_stickers_v1",wa=10,de=["lesson","encyclopedia","flashcard","listening","karuta","timeattack","memory","spell","wordpuzzle","writing"];function oe(){return{lesson:0,encyclopedia:0,flashcard:0,listening:0,karuta:0,timeattack:0,memory:0,spell:0,wordpuzzle:0,writing:0}}var _a={totalStudySeconds:0,modeStudySeconds:oe(),totalAnswers:0,correctAnswers:0,perfectClears:0,gamesCompleted:0,modeClears:oe()},ms=["classic","sakura","pastel","space"],_t=/^\d{4}-\d{2}-\d{2}$/,kt=864e5,Tt=[{day:3,theme:"sakura"},{day:5,theme:"pastel"},{day:7,theme:"space"}],gs={stampedDates:[],totalStamps:0,currentStreak:0,bestStreak:0,lastStampDate:null,claimedMilestones:[],unlockedThemes:["classic"],activeTheme:"classic"};var Ct={schemaVersion:4,karutaBestScore:0,karutaBestCards:0,karutaCpuWins:0,karutaSurvivalBestScore:0,karutaSurvivalBestCards:0,timeAttackBestScore:0,timeAttackRanking:[],memoryBestTurns4:null,memoryBestTurns6:null,spellBestStreak:0,wordPuzzleBestScore:0,wordPuzzleBestStreak:0,listeningBestScore:0,flashcardBestKnown:0,lessonCompletedCount:0,lessonTotalXp:0,lessonBestCombo:0,studiedWordIds:[],muted:!1,bgmEnabled:!0,preferredFourLineMode:"answer",dailyStamps:{...gs,stampedDates:[],claimedMilestones:[],unlockedThemes:["classic"]},studyRecord:{..._a,modeStudySeconds:oe(),modeClears:oe()},rewardStickers:{unlocked:{},bestCombo:0,timeAttackNewBestCount:0,unseenIds:[]}};function Ne(o=new Date){let e=o.getFullYear(),t=String(o.getMonth()+1).padStart(2,"0"),s=String(o.getDate()).padStart(2,"0");return`${e}-${t}-${s}`}function ve(o){if(!_t.test(o))return NaN;let[e,t,s]=o.split("-").map(Number);return Date.UTC(e,t-1,s)}function Mt(o,e){if(o.length===0)return{current:0,best:0};let t=1,s=1;for(let n=1;n<o.length;n++){let l=ve(o[n-1]),d=ve(o[n]);d-l===kt?(s+=1,s>t&&(t=s)):d>l&&(s=1)}let a=ve(e),i=ve(o[o.length-1]);if(!Number.isFinite(a)||!Number.isFinite(i)||a-i>kt)return{current:0,best:t};let r=1;for(let n=o.length-1;n>0;n--){let l=ve(o[n]),d=ve(o[n-1]);if(l-d===kt)r+=1;else break}return{current:r,best:Math.max(t,r)}}function Se(){return{...gs,stampedDates:[],claimedMilestones:[],unlockedThemes:["classic"]}}function $e(){return{totalStudySeconds:0,modeStudySeconds:oe(),totalAnswers:0,correctAnswers:0,perfectClears:0,gamesCompleted:0,modeClears:oe()}}function Te(){return{unlocked:{},bestCombo:0,timeAttackNewBestCount:0,unseenIds:[]}}function xt(){return{...Ct,timeAttackRanking:[],studiedWordIds:[...Ct.studiedWordIds],dailyStamps:Se(),studyRecord:$e(),rewardStickers:Te()}}var Ca=new Set(Y.map(o=>o.id));function fs(o){if(!o||typeof o!="object")return Te();let e=o,t={};if(e.unlocked&&typeof e.unlocked=="object")for(let[a,i]of Object.entries(e.unlocked)){if(!Ca.has(a)||!i||typeof i!="object")continue;let r=i,n=Number.isFinite(r.timestamp)?Number(r.timestamp):Date.now(),l=typeof r.unlockedAt=="string"&&r.unlockedAt.length>0?r.unlockedAt.slice(0,20):Ge(new Date(n));t[a]={unlockedAt:l,timestamp:n}}let s=Array.isArray(e.unseenIds)?Array.from(new Set(e.unseenIds.filter(a=>typeof a=="string"&&!!t[a]))):[];return{unlocked:t,bestCombo:Number.isFinite(e.bestCombo)?Math.max(0,Math.round(Number(e.bestCombo))):0,timeAttackNewBestCount:Number.isFinite(e.timeAttackNewBestCount)?Math.max(0,Math.round(Number(e.timeAttackNewBestCount))):0,unseenIds:s}}function xa(o,e){let t={...o.unlocked};for(let[a,i]of Object.entries(e.unlocked))(!t[a]||i.timestamp<t[a].timestamp)&&(t[a]=i);let s=new Set([...o.unseenIds.filter(a=>!!t[a]),...e.unseenIds.filter(a=>!!t[a])]);return{unlocked:t,bestCombo:Math.max(o.bestCombo,e.bestCombo),timeAttackNewBestCount:Math.max(o.timeAttackNewBestCount,e.timeAttackNewBestCount),unseenIds:Array.from(s)}}function bs(){try{if(typeof window>"u"||!window.localStorage)return Te();let o=window.localStorage.getItem(ps);return o?fs(JSON.parse(o)):Te()}catch{return Te()}}function Me(o){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(ps,JSON.stringify(o))}catch{}}function ls(o){let e=oe();if(!o||typeof o!="object")return e;let t=o;for(let s of de){let a=t[s];e[s]=Number.isFinite(a)?Math.max(0,Math.round(Number(a))):0}return e}function vs(o){if(!o||typeof o!="object")return $e();let e=o,t=ls(e.modeStudySeconds),s=de.reduce((h,p)=>h+t[p],0),a=Math.max(s,Number.isFinite(e.totalStudySeconds)?Math.max(0,Math.round(Number(e.totalStudySeconds))):0),i=Number.isFinite(e.totalAnswers)?Math.max(0,Math.round(Number(e.totalAnswers))):0,r=Math.min(i,Number.isFinite(e.correctAnswers)?Math.max(0,Math.round(Number(e.correctAnswers))):0),n=ls(e.modeClears),l=de.reduce((h,p)=>h+n[p],0),d=Math.max(l,Number.isFinite(e.gamesCompleted)?Math.max(0,Math.round(Number(e.gamesCompleted))):0),u=Number.isFinite(e.perfectClears)?Math.max(0,Math.round(Number(e.perfectClears))):0;return{totalStudySeconds:a,modeStudySeconds:t,totalAnswers:i,correctAnswers:r,perfectClears:u,gamesCompleted:d,modeClears:n}}function Sa(o,e){let t=oe(),s=oe();for(let l of de)t[l]=Math.max(o.modeStudySeconds[l],e.modeStudySeconds[l]),s[l]=Math.max(o.modeClears[l],e.modeClears[l]);let a=de.reduce((l,d)=>l+t[d],0),i=de.reduce((l,d)=>l+s[d],0),r=Math.max(o.totalAnswers,e.totalAnswers),n=Math.min(r,Math.max(o.correctAnswers,e.correctAnswers));return{totalStudySeconds:Math.max(o.totalStudySeconds,e.totalStudySeconds,a),modeStudySeconds:t,totalAnswers:r,correctAnswers:n,perfectClears:Math.max(o.perfectClears,e.perfectClears),gamesCompleted:Math.max(o.gamesCompleted,e.gamesCompleted,i),modeClears:s}}function ys(){try{if(typeof window>"u"||!window.localStorage)return $e();let o=window.localStorage.getItem(us);return o?vs(JSON.parse(o)):$e()}catch{return $e()}}function je(o){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(us,JSON.stringify(o))}catch{}}function ks(o){if(!o||typeof o!="object")return Se();let e=o,t=new Set;if(Array.isArray(e.stampedDates))for(let h of e.stampedDates)typeof h=="string"&&_t.test(h)&&t.add(h);typeof e.lastStampDate=="string"&&_t.test(e.lastStampDate)&&t.add(e.lastStampDate);let s=Array.from(t).sort().slice(-365),a=Math.max(s.length,Number.isFinite(e.totalStamps)?Math.max(0,Math.round(Number(e.totalStamps))):0),i=Ne(),r=Mt(s,i),n=Math.max(r.best,Number.isFinite(e.bestStreak)?Math.max(0,Math.round(Number(e.bestStreak))):0),l=new Set;if(Array.isArray(e.claimedMilestones))for(let h of e.claimedMilestones)Number.isFinite(h)&&Number(h)>0&&l.add(Math.round(Number(h)));let d=new Set(["classic"]);if(Array.isArray(e.unlockedThemes))for(let h of e.unlockedThemes)ms.includes(h)&&d.add(h);for(let h of Tt)a>=h.day&&(l.add(h.day),d.add(h.theme));let u=typeof e.activeTheme=="string"&&d.has(e.activeTheme)?e.activeTheme:"classic";return{stampedDates:s,totalStamps:a,currentStreak:r.current,bestStreak:n,lastStampDate:s.length>0?s[s.length-1]:null,claimedMilestones:Array.from(l).sort((h,p)=>h-p),unlockedThemes:Array.from(d),activeTheme:u}}function $a(o,e){let t=new Set([...o.stampedDates,...e.stampedDates]),s=Array.from(t).sort().slice(-365),a=Math.max(o.totalStamps,e.totalStamps,s.length),i=Ne(),r=Mt(s,i),n=Math.max(o.bestStreak,e.bestStreak,r.best),l=new Set([...o.claimedMilestones,...e.claimedMilestones]),d=new Set(["classic",...o.unlockedThemes,...e.unlockedThemes]);for(let h of Tt)a>=h.day&&(l.add(h.day),d.add(h.theme));let u=e.activeTheme!=="classic"&&d.has(e.activeTheme)?e.activeTheme:d.has(o.activeTheme)?o.activeTheme:"classic";return{stampedDates:s,totalStamps:a,currentStreak:r.current,bestStreak:n,lastStampDate:s.length>0?s[s.length-1]:null,claimedMilestones:Array.from(l).sort((h,p)=>h-p),unlockedThemes:Array.from(d),activeTheme:u}}function ws(){try{if(typeof window>"u"||!window.localStorage)return Se();let o=window.localStorage.getItem(hs);return o?ks(JSON.parse(o)):Se()}catch{return Se()}}function Et(o){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(hs,JSON.stringify(o))}catch{}}function Lt(o){return[...o].sort((e,t)=>t.score!==e.score?t.score-e.score:t.correctCount!==e.correctCount?t.correctCount-e.correctCount:t.maxCombo!==e.maxCombo?t.maxCombo-e.maxCombo:t.timestamp-e.timestamp).slice(0,wa)}function _s(o){if(!Array.isArray(o))return[];let e=[];for(let t of o){if(!t||typeof t!="object")continue;let s=t,a=Number.isFinite(s.score)?Math.max(0,Math.round(Number(s.score))):0;if(a<=0)continue;let i=Number.isFinite(s.timestamp)?Number(s.timestamp):Date.now();e.push({id:typeof s.id=="string"&&s.id.length>0?s.id:`ta_${i}_${a}`,score:a,correctCount:Number.isFinite(s.correctCount)?Math.max(0,Math.round(Number(s.correctCount))):0,maxCombo:Number.isFinite(s.maxCombo)?Math.max(0,Math.round(Number(s.maxCombo))):0,accuracy:Number.isFinite(s.accuracy)?Math.max(0,Math.min(100,Math.round(Number(s.accuracy)))):100,categoryLabel:typeof s.categoryLabel=="string"&&s.categoryLabel?s.categoryLabel.slice(0,24):"すべて",gradeLabel:typeof s.gradeLabel=="string"&&s.gradeLabel?s.gradeLabel.slice(0,16):"全学年",date:typeof s.date=="string"&&s.date?s.date.slice(0,20):Ge(new Date(i)),timestamp:i})}return Lt(e)}function Ta(o,e){let t=new Map;for(let s of[...o,...e]){let a=s.id||`${s.timestamp}_${s.score}`;t.has(a)||t.set(a,s)}return Lt(Array.from(t.values()))}function Cs(){try{if(typeof window>"u"||!window.localStorage)return[];let o=window.localStorage.getItem(ds);return o?_s(JSON.parse(o)):[]}catch{return[]}}function xs(o){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(ds,JSON.stringify(o))}catch{}}function Ge(o){let e=o.getFullYear(),t=String(o.getMonth()+1).padStart(2,"0"),s=String(o.getDate()).padStart(2,"0");return`${e}/${t}/${s}`}var C=(()=>{let o=xt(),e=Cs();return e.length>0&&(o.timeAttackRanking=e,o.timeAttackBestScore=e[0].score),o.dailyStamps=ws(),o.studyRecord=ys(),o.rewardStickers=bs(),o})();function cs(o){let e=Cs(),t=ws(),s=ys(),a=bs();if(!o||typeof o!="object"){let m=xt();return m.timeAttackRanking=e,m.timeAttackBestScore=e[0]?.score??0,m.dailyStamps=t,m.studyRecord=s,m.rewardStickers=a,m}let i=o,r=i.preferredFourLineMode==="answer"||i.preferredFourLineMode==="hidden"||i.preferredFourLineMode==="hint"?i.preferredFourLineMode:"answer",n=Ta(_s(i.timeAttackRanking),e),l=n[0]?.score??0,d=Number.isFinite(i.timeAttackBestScore)?Math.max(0,Number(i.timeAttackBestScore)):0,u=$a(ks(i.dailyStamps),t),h=Sa(vs(i.studyRecord),s),p=xa(fs(i.rewardStickers),a);return{...xt(),karutaBestScore:Number.isFinite(i.karutaBestScore)?Math.max(0,Number(i.karutaBestScore)):0,karutaBestCards:Number.isFinite(i.karutaBestCards)?Math.max(0,Number(i.karutaBestCards)):0,karutaCpuWins:Number.isFinite(i.karutaCpuWins)?Math.max(0,Math.round(Number(i.karutaCpuWins))):0,karutaSurvivalBestScore:Number.isFinite(i.karutaSurvivalBestScore)?Math.max(0,Math.round(Number(i.karutaSurvivalBestScore))):0,karutaSurvivalBestCards:Number.isFinite(i.karutaSurvivalBestCards)?Math.max(0,Math.round(Number(i.karutaSurvivalBestCards))):0,timeAttackBestScore:Math.max(d,l),timeAttackRanking:n,memoryBestTurns4:Number.isFinite(i.memoryBestTurns4)?Number(i.memoryBestTurns4):null,memoryBestTurns6:Number.isFinite(i.memoryBestTurns6)?Number(i.memoryBestTurns6):null,spellBestStreak:Number.isFinite(i.spellBestStreak)?Math.max(0,Number(i.spellBestStreak)):0,wordPuzzleBestScore:Number.isFinite(i.wordPuzzleBestScore)?Math.max(0,Number(i.wordPuzzleBestScore)):0,wordPuzzleBestStreak:Number.isFinite(i.wordPuzzleBestStreak)?Math.max(0,Number(i.wordPuzzleBestStreak)):0,listeningBestScore:Number.isFinite(i.listeningBestScore)?Math.max(0,Number(i.listeningBestScore)):0,flashcardBestKnown:Number.isFinite(i.flashcardBestKnown)?Math.max(0,Number(i.flashcardBestKnown)):0,lessonCompletedCount:Number.isFinite(i.lessonCompletedCount)?Math.max(0,Math.round(Number(i.lessonCompletedCount))):0,lessonTotalXp:Number.isFinite(i.lessonTotalXp)?Math.max(0,Math.round(Number(i.lessonTotalXp))):0,lessonBestCombo:Number.isFinite(i.lessonBestCombo)?Math.max(0,Math.round(Number(i.lessonBestCombo))):0,studiedWordIds:Array.isArray(i.studiedWordIds)?i.studiedWordIds.filter(m=>typeof m=="string").slice(0,2e3):[],muted:!!i.muted,bgmEnabled:i.bgmEnabled===void 0?!0:!!i.bgmEnabled,preferredFourLineMode:r,dailyStamps:u,studyRecord:h,rewardStickers:p}}async function Ss(){try{let o=await rs(wt,Ct);C=cs(o),ue({silent:!0}),C.timeAttackRanking.length>0&&xs(C.timeAttackRanking),(C.dailyStamps.totalStamps>0||C.dailyStamps.activeTheme!=="classic")&&Et(C.dailyStamps),(C.studyRecord.totalStudySeconds>0||C.studyRecord.totalAnswers>0||C.studyRecord.gamesCompleted>0)&&je(C.studyRecord),(Object.keys(C.rewardStickers.unlocked).length>0||C.rewardStickers.bestCombo>0)&&Me(C.rewardStickers)}catch{C=cs(null)}try{ns(()=>({[wt]:C}),{intervalMs:15e3})}catch{}return C}function S(){return C}function F(o){return o(C),os(wt,C).catch(()=>{}),C}function ze(){return C.timeAttackRanking}function $s(o){let e=Date.now(),t=Math.max(0,Math.round(o.score)),s={id:`ta_${e}_${Math.floor(Math.random()*1e4)}`,score:t,correctCount:Math.max(0,Math.round(o.correctCount)),maxCombo:Math.max(0,Math.round(o.maxCombo)),accuracy:Math.max(0,Math.min(100,Math.round(o.accuracy))),categoryLabel:o.categoryLabel||"すべて",gradeLabel:o.gradeLabel||"全学年",date:Ge(new Date(e)),timestamp:e};if(t<=0)return{record:s,rank:null,isNewBest:!1,ranking:C.timeAttackRanking};let a=C.timeAttackBestScore,i=Lt([...C.timeAttackRanking,s]),r=i.findIndex(d=>d.id===s.id),n=r>=0?r+1:null,l=n===1&&t>a;return F(d=>{d.timeAttackRanking=i,d.timeAttackBestScore=Math.max(d.timeAttackBestScore,t),l&&(d.rewardStickers.timeAttackNewBestCount=(d.rewardStickers.timeAttackNewBestCount||0)+1),s.maxCombo>(d.rewardStickers.bestCombo||0)&&(d.rewardStickers.bestCombo=s.maxCombo)}),xs(i),Me(C.rewardStickers),ue(),{record:s,rank:n,isNewBest:l,ranking:i}}var St=new Set;function Ts(o){return St.add(o),()=>{St.delete(o)}}function Ft(){return C.dailyStamps}function he(o=new Date){let e=Ne(o);return C.dailyStamps.stampedDates.includes(e)}function Oe(o="learning",e=new Date){let t=Ne(e),s=C.dailyStamps;if(s.stampedDates.includes(t)){let f=s.totalStamps,_=f>0?(f-1)%7+1:0,v=f>0?Math.floor((f-1)/7)+1:1;return{awarded:!1,reason:o,date:t,totalStamps:f,currentStreak:s.currentStreak,dayInCard:_,weekNumber:v,newlyUnlockedThemes:[],newlyClaimedMilestones:[]}}let a=Array.from(new Set([...s.stampedDates,t])).sort().slice(-365),i=Math.max(s.totalStamps+1,a.length),r=Mt(a,t),n=Math.max(s.bestStreak,r.best),l=new Set(s.claimedMilestones),d=new Set(s.unlockedThemes),u=[],h=[];for(let f of Tt)i>=f.day&&(l.has(f.day)||(l.add(f.day),u.push(f.day)),d.has(f.theme)||(d.add(f.theme),h.push(f.theme)));let p={stampedDates:a,totalStamps:i,currentStreak:r.current,bestStreak:n,lastStampDate:t,claimedMilestones:Array.from(l).sort((f,_)=>f-_),unlockedThemes:Array.from(d),activeTheme:s.activeTheme};F(f=>{f.dailyStamps=p}),Et(p);let m=(i-1)%7+1,b=Math.floor((i-1)/7)+1,x={awarded:!0,reason:o,date:t,totalStamps:i,currentStreak:r.current,dayInCard:m,weekNumber:b,newlyUnlockedThemes:h,newlyClaimedMilestones:u};return St.forEach(f=>{try{f(x)}catch{}}),ue(),x}function Ms(o){return!ms.includes(o)||o!=="classic"&&!C.dailyStamps.unlockedThemes.includes(o)?!1:(F(e=>{e.dailyStamps.activeTheme=o}),Et(C.dailyStamps),!0)}function Es(){return Oe("learning")}function P(o){let e=!1;C.studiedWordIds.includes(o)||(e=!0,F(t=>{t.studiedWordIds.includes(o)||t.studiedWordIds.push(o)})),he()||Oe("learning"),e&&ue()}function Ee(o=C.studyRecord){return o.totalAnswers<=0?null:Math.round(o.correctAnswers/o.totalAnswers*100)}function Ls(o,e){let t=Math.floor(e);!Number.isFinite(t)||t<=0||(F(s=>{s.studyRecord.totalStudySeconds+=t,s.studyRecord.modeStudySeconds[o]=(s.studyRecord.modeStudySeconds[o]||0)+t}),je(C.studyRecord),ue())}function B(o,e){F(t=>{t.studyRecord.totalAnswers+=1,e&&(t.studyRecord.correctAnswers+=1)}),je(C.studyRecord),ue()}function K(o,e){F(t=>{t.studyRecord.gamesCompleted+=1,t.studyRecord.modeClears[o]=(t.studyRecord.modeClears[o]||0)+1,e&&(t.studyRecord.perfectClears+=1)}),je(C.studyRecord),ue()}var $t=new Set;function Fs(o){return $t.add(o),()=>{$t.delete(o)}}function Bs(){return C.rewardStickers}function Le(){return Object.keys(C.rewardStickers.unlocked).length}function Bt(){return C.rewardStickers.unseenIds}function At(o){let e=C.rewardStickers.unseenIds;if(e.length===0)return;let t=o?e.filter(s=>!o.includes(s)):[];t.length!==e.length&&(F(s=>{s.rewardStickers.unseenIds=t}),Me(C.rewardStickers))}function Fe(o){let e=Math.max(0,Math.round(o));e<=(C.rewardStickers.bestCombo||0)||(F(t=>{t.rewardStickers.bestCombo=Math.max(t.rewardStickers.bestCombo||0,e)}),Me(C.rewardStickers),ue())}function ue(o={}){let{silent:e=!1}=o,t=C.rewardStickers,s=[],a=Date.now(),i=Ge(new Date(a));for(let n of Y){if(n.id==="sticker_half"||t.unlocked[n.id])continue;n.evaluate(C).unlocked&&(t.unlocked[n.id]={unlockedAt:i,timestamp:a},s.push(n.id))}let r=Y.find(n=>n.id==="sticker_half");if(r&&!t.unlocked[r.id]){let n=Object.keys(t.unlocked).filter(d=>d!==r.id).length;r.evaluate(C,n).unlocked&&(t.unlocked[r.id]={unlockedAt:i,timestamp:a},s.push(r.id))}if(s.length>0){if(!e){let n=new Set([...t.unseenIds,...s]);t.unseenIds=Array.from(n)}F(n=>{n.rewardStickers={...t}}),Me(C.rewardStickers),e||$t.forEach(n=>{try{n([...s])}catch{}})}return s}var As=["#FACC15","#F59E0B","#FB7185","#38BDF8","#34D399","#A78BFA","#F472B6"],It=class{overlayEl=null;canvas=null;ctx=null;rafId=0;resizeHandler=null;keyHandler=null;pendingIds=[];activeStickers=[];currentIndex=0;batchTimer=null;callbacks={};sparkles=[];lastTime=0;width=800;height=600;setCallbacks(e){this.callbacks=e}isOpen(){return this.overlayEl!==null}enqueue(e){let t=e.filter(s=>!!re(s));if(t.length!==0){for(let s of t)if(this.overlayEl){if(!this.activeStickers.some(a=>a.id===s)){let a=re(s);a&&(this.activeStickers.push(a),this.renderCard())}}else this.pendingIds.includes(s)||this.pendingIds.push(s);this.overlayEl||(this.batchTimer!==null&&window.clearTimeout(this.batchTimer),this.batchTimer=window.setTimeout(()=>{this.batchTimer=null,this.flushQueue()},180))}}flushQueue(){if(this.pendingIds.length===0)return;if(w.isOpen()){w.onDismissOnce(()=>{window.setTimeout(()=>this.flushQueue(),140)});return}let t=this.pendingIds.splice(0).map(s=>re(s)).filter(s=>!!s);t.length!==0&&this.showStickers(t)}showStickers(e){if(e.length===0)return;this.dismiss(!0),this.activeStickers=[...e],this.currentIndex=0;let t=document.createElement("div");if(t.className="sticker-reward-overlay",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","ごほうびシール獲得"),t.innerHTML=`
      <canvas class="sticker-reward-canvas" aria-hidden="true"></canvas>
      <div class="sticker-reward-card-slot"></div>
    `,document.body.appendChild(t),this.overlayEl=t,this.renderCard(),c.playSfx("sticker"),t.addEventListener("click",s=>{let a=s.target,i=a?.closest("[data-stk-pop-action]");if(i){let r=i.dataset.stkPopAction;if(r==="next"){this.currentIndex<this.activeStickers.length-1?(this.currentIndex+=1,c.playSfx("sticker"),this.renderCard(),this.burstSparkles(this.width*.5,this.height*.42,34)):(c.playSfx("tap"),this.dismiss());return}if(r==="select"){let n=Number(i.dataset.index);Number.isFinite(n)&&n>=0&&n<this.activeStickers.length&&(this.currentIndex=n,c.playSfx("sticker"),this.renderCard(),this.burstSparkles(this.width*.5,this.height*.42,24));return}if(r==="open-book"){c.playSfx("tap"),this.dismiss(),this.callbacks.onOpenStickerBook?.();return}if(r==="close"){c.playSfx("tap"),this.dismiss();return}}(a===t||a?.classList.contains("sticker-reward-canvas"))&&(c.playSfx("tap"),this.dismiss())}),this.keyHandler=s=>{s.key==="Escape"?(s.preventDefault(),c.playSfx("tap"),this.dismiss()):s.key==="ArrowRight"&&this.currentIndex<this.activeStickers.length-1?(this.currentIndex+=1,c.playSfx("sticker"),this.renderCard(),this.burstSparkles(this.width*.5,this.height*.42,24)):s.key==="ArrowLeft"&&this.currentIndex>0&&(this.currentIndex-=1,c.playSfx("tap"),this.renderCard())},window.addEventListener("keydown",this.keyHandler),this.canvas=t.querySelector(".sticker-reward-canvas"),this.canvas){this.setupCanvas(),this.resizeHandler=()=>this.setupCanvas(),window.addEventListener("resize",this.resizeHandler),this.burstSparkles(this.width*.5,this.height*.42,46),this.lastTime=performance.now();let s=a=>{if(!this.overlayEl)return;let i=Math.min(.05,Math.max(.001,(a-this.lastTime)/1e3));this.lastTime=a,this.step(i),this.draw(),this.rafId=requestAnimationFrame(s)};this.rafId=requestAnimationFrame(s)}}renderCard(){if(!this.overlayEl)return;let e=this.overlayEl.querySelector(".sticker-reward-card-slot");if(!e)return;let t=this.activeStickers[this.currentIndex];if(!t)return;let s=xe(t.category),a=this.activeStickers.length,i=this.currentIndex<a-1,r=Le(),n="★".repeat(t.rarity)+"☆".repeat(3-t.rarity),l=a>1?`
          <div class="sticker-reward-tray" role="tablist" aria-label="獲得したシール一覧">
            ${this.activeStickers.map((d,u)=>`
                  <button
                    type="button"
                    class="sticker-reward-thumb ${u===this.currentIndex?"is-active":""}"
                    data-stk-pop-action="select"
                    data-index="${u}"
                    aria-selected="${u===this.currentIndex?"true":"false"}"
                    title="${g(d.title)}"
                  >
                    ${fe(d,!0,40)}
                  </button>
                `).join("")}
          </div>
        `:"";e.innerHTML=`
      <div class="sticker-reward-card" style="--stk-accent:${s.accent}; --stk-bg:${s.softBg}">
        <div class="sticker-reward-top-badge">
          <span>✨ ごほうびシール ゲット！ ✨</span>
          ${a>1?`<span class="sticker-reward-counter">${this.currentIndex+1} / ${a}</span>`:""}
        </div>

        <div class="sticker-reward-notebook-patch">
          <div class="sticker-reward-burst-ring" aria-hidden="true"></div>
          <div class="sticker-reward-hero-wrap" style="--sticker-tilt:${t.tiltDeg}deg">
            ${fe(t,!0,132)}
            <span class="sticker-reward-paste-tag">ペタッ！</span>
          </div>
        </div>

        <div class="sticker-reward-meta-row">
          <span class="sticker-reward-cat-pill">${s.icon} ${g(s.labelJa)}</span>
          <span class="sticker-reward-rarity" aria-label="レア度 ${t.rarity}">${n}</span>
        </div>

        <h2 class="sticker-reward-title">${g(t.title)}</h2>
        <p class="sticker-reward-comment">${g(t.comment)}</p>

        <div class="sticker-reward-progress-note">
          📒 ごほうび帳に貼られたよ！（いま <strong>${r} / ${Y.length}</strong> まい）
        </div>

        ${l}

        <div class="sticker-reward-actions">
          ${i?'<button type="button" class="btn-primary btn-lg" data-stk-pop-action="next">つぎのシールへ ▶</button>':'<button type="button" class="btn-primary btn-lg" data-stk-pop-action="close">やったね！とじる</button>'}
          <button type="button" class="btn-secondary" data-stk-pop-action="open-book">📒 ごほうび帳をみる</button>
        </div>
      </div>
    `}dismiss(e=!1){this.batchTimer!==null&&(window.clearTimeout(this.batchTimer),this.batchTimer=null),this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.resizeHandler&&(window.removeEventListener("resize",this.resizeHandler),this.resizeHandler=null),this.keyHandler&&(window.removeEventListener("keydown",this.keyHandler),this.keyHandler=null),this.overlayEl&&(this.overlayEl.remove(),this.overlayEl=null),this.canvas=null,this.ctx=null,this.sparkles=[],this.activeStickers=[],this.currentIndex=0,e||this.callbacks.onClosed?.()}setupCanvas(){if(!this.canvas)return;let e=Math.min(window.devicePixelRatio||1,2);this.width=window.innerWidth||800,this.height=window.innerHeight||600,this.canvas.width=Math.round(this.width*e),this.canvas.height=Math.round(this.height*e);let t=this.canvas.getContext("2d");t&&(t.setTransform(e,0,0,e,0,0),this.ctx=t)}burstSparkles(e,t,s){for(let a=0;a<s;a++){let i=Math.PI*2*a/s+(Math.random()-.5)*.35,r=90+Math.random()*240;this.sparkles.push({x:e,y:t,vx:Math.cos(i)*r,vy:Math.sin(i)*r-40,size:4+Math.random()*6,alpha:1,decay:.55+Math.random()*.5,angle:Math.random()*Math.PI*2,vAngle:(Math.random()-.5)*7,color:As[a%As.length]})}}step(e){for(let t of this.sparkles)t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=Math.pow(.32,e),t.vy=t.vy*Math.pow(.38,e)+140*e,t.angle+=t.vAngle*e,t.alpha-=t.decay*e;this.sparkles=this.sparkles.filter(t=>t.alpha>.02)}draw(){let e=this.ctx;if(e){e.clearRect(0,0,this.width,this.height);for(let t of this.sparkles){e.save(),e.translate(t.x,t.y),e.rotate(t.angle),e.globalAlpha=Math.max(0,Math.min(1,t.alpha)),e.fillStyle=t.color;let s=t.size,a=s*.38;e.beginPath();for(let i=0;i<8;i++){let r=i%2===0?s:a,n=Math.PI*i/4,l=Math.cos(n)*r,d=Math.sin(n)*r;i===0?e.moveTo(l,d):e.lineTo(l,d)}e.closePath(),e.fill(),e.restore()}}}},Be=new It;var Is=["#F59E0B","#EA580C","#EC4899","#3B82F6","#10B981","#8B5CF6","#FACC15","#06B6D4"],Ds=["★","✦","✧","●"];function Rs(o){return o<2?0:o===2?1:o<5?2:o<10?3:4}function Ma(o){return o===3||o===5||o===10||o>10&&o%5===0}function Ea(o){return o>=10?"かみレベル！すごい！":o>=5?"絶好調！フィーバー！":o>=3?"ナイス！そのちょうし！":o===2?"連続せいかい！":""}function J(o){if(o<2)return"";let e=Rs(o),t=e>=4?"👑":e>=3?"✨":e>=2?"🔥":"★";return`<span class="combo-live-pill is-tier-${e}" aria-live="polite">${t} ${o}コンボ！</span>`}var Dt=class{layerEl=null;activeTimers=new Set;ensureLayer(){if(this.layerEl&&this.layerEl.isConnected)return this.layerEl;let e=document.createElement("div");return e.className="combo-fx-layer",e.setAttribute("aria-hidden","true"),document.body.appendChild(e),this.layerEl=e,e}trigger(e,t){if(e<2||typeof document>"u")return;let s=this.ensureLayer(),a=Rs(e),i=Ma(e),r=Ea(e),n=window.innerWidth||800,l=window.innerHeight||600,d=n*.5,u=Math.max(110,Math.min(l*.28,220));if(t&&t.isConnected){let v=t.getBoundingClientRect();v.width>0&&v.height>0&&(d=Math.max(100,Math.min(n-100,v.left+v.width*.5)),u=Math.max(92,Math.min(l-140,v.top+v.height*.32)))}s.querySelectorAll(".combo-pop-banner").forEach(v=>v.remove());let h=document.createElement("div");h.className=`combo-pop-banner is-tier-${a} ${i?"is-milestone":""}`,h.style.left=`${Math.round(d)}px`,h.style.top=`${Math.round(u)}px`;let p=a>=4?"👑":a>=3?"✨":a>=2?"🔥":"★";h.innerHTML=`
      <div class="combo-pop-main">${p} ${e}コンボ！</div>
      ${r?`<div class="combo-pop-sub">${g(r)}</div>`:""}
    `,s.appendChild(h);let m=a>=4?26:a>=3?20:i?16:a>=2?12:6,b=a>=4?135:a>=3?115:a>=2?92:64,x=document.createElement("div");x.className="combo-spark-burst",x.style.left=`${Math.round(d)}px`,x.style.top=`${Math.round(u)}px`;for(let v=0;v<m;v++){let D=Math.PI*2*v/m+(Math.random()-.5)*.35,A=b*(.5+Math.random()*.55),E=Math.round(Math.cos(D)*A),T=Math.round(Math.sin(D)*A-14),H=Math.round((Math.random()-.5)*240),G=(a>=3?15:12)+Math.round(Math.random()*9),O=Is[v%Is.length],R=Ds[v%Ds.length],W=document.createElement("span");W.className="combo-spark-particle",W.textContent=R,W.style.color=O,W.style.fontSize=`${G}px`,W.style.setProperty("--dx",`${E}px`),W.style.setProperty("--dy",`${T}px`),W.style.setProperty("--rot",`${H}deg`),W.style.animationDelay=`${Math.round(Math.random()*80)}ms`,x.appendChild(W)}s.appendChild(x);let f=i?1350:1050,_=window.setTimeout(()=>{h.remove(),x.remove(),this.activeTimers.delete(_)},f);this.activeTimers.add(_)}clear(){this.activeTimers.forEach(e=>window.clearTimeout(e)),this.activeTimers.clear(),this.layerEl&&(this.layerEl.innerHTML="")}},k=new Dt;function La(o){return o===1?'<span class="rank-medal is-gold" aria-label="1位">1</span>':o===2?'<span class="rank-medal is-silver" aria-label="2位">2</span>':o===3?'<span class="rank-medal is-bronze" aria-label="3位">3</span>':`<span class="rank-medal is-other" aria-label="${o}位">${o}</span>`}function qe(o){let{records:e,highlightId:t=null,title:s="ハイスコアランキング（TOP 10）",compact:a=!1,emptyMessage:i="まだきろくがありません。タイムアタックに挑戦して、さいしょのチャンピオンをめざそう！"}=o;return!e||e.length===0?`
      <div class="ranking-board ${a?"is-compact":""}">
        <div class="ranking-board-head">
          <span class="ranking-trophy-icon" aria-hidden="true">🏆</span>
          <h3 class="ranking-board-title">${g(s)}</h3>
        </div>
        <div class="ranking-empty">
          <p>${g(i)}</p>
        </div>
      </div>
    `:`
    <div class="ranking-board ${a?"is-compact":""}">
      <div class="ranking-board-head">
        <span class="ranking-trophy-icon" aria-hidden="true">🏆</span>
        <h3 class="ranking-board-title">${g(s)}</h3>
        <span class="ranking-count-pill">全${e.length}件</span>
      </div>
      <div class="ranking-list" role="list" aria-label="${g(s)}">
        ${e.map((r,n)=>{let l=n+1,d=!!(t&&r.id===t);return`
              <div class="ranking-row ${l<=3?`is-top-${l}`:""} ${d?"is-current-run":""}" role="listitem">
                <div class="ranking-col-rank">
                  ${La(l)}
                </div>
                <div class="ranking-col-score">
                  <div class="ranking-score-val">
                    <strong>${r.score.toLocaleString()}</strong><span>てん</span>
                    ${d?'<span class="ranking-new-tag">NEW!</span>':""}
                  </div>
                  <div class="ranking-meta-tags">
                    <span>せいかい ${r.correctCount}もん</span>
                    <span>最大${r.maxCombo}コンボ</span>
                    <span>${g(r.categoryLabel)}</span>
                  </div>
                </div>
                <div class="ranking-col-date">
                  <span class="ranking-date">${g(r.date)}</span>
                  <span class="ranking-acc">正答率 ${r.accuracy}%</span>
                </div>
              </div>
            `}).join("")}
      </div>
    </div>
  `}function Ws(o){return`
    <div class="modal-backdrop ranking-modal-backdrop" data-title-action="close-ranking">
      <div class="ranking-modal" role="dialog" aria-modal="true" aria-label="タイムアタック ハイスコアランキング">
        <div class="ranking-modal-header">
          <div class="ranking-modal-heading">
            <span class="ranking-modal-badge">TIME ATTACK</span>
            <h2>ハイスコアランキング</h2>
          </div>
          <button type="button" class="icon-close-btn" data-title-action="close-ranking" aria-label="とじる">✕</button>
        </div>

        <div class="ranking-modal-body">
          ${qe({records:o,title:"タイムアタック 歴代ベスト（TOP 10）"})}
        </div>

        <div class="ranking-modal-footer">
          <button type="button" class="btn-accent btn-lg" data-title-action="play-timeattack">タイムアタックに挑戦 ▶</button>
          <button type="button" class="btn-secondary" data-title-action="close-ranking">とじる</button>
        </div>
      </div>
    </div>
  `}var Rt=[{id:"classic",nameJa:"ノート",descJa:"おちついたクリーム色の4線ノート",unlockDay:0,icon:"📓",previewGradient:"linear-gradient(135deg, #F7F4EC 0%, #EDE5D4 100%)",accent:"#0F766E"},{id:"sakura",nameJa:"さくら",descJa:"やさしい桜いろ＆舞う花びら",unlockDay:3,icon:"🌸",previewGradient:"linear-gradient(135deg, #FFF5F8 0%, #FBCFE8 100%)",accent:"#DB2777"},{id:"pastel",nameJa:"パステル",descJa:"ゆめいろグラデーション＆きらきら",unlockDay:5,icon:"🍬",previewGradient:"linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 50%, #CCFBF1 100%)",accent:"#7C3AED"},{id:"space",nameJa:"うちゅう",descJa:"きらめく夜空と星空のテーマ",unlockDay:7,icon:"🚀",previewGradient:"linear-gradient(135deg, #141B34 0%, #26234E 100%)",accent:"#4F46E5"}];function Ke(o){return Rt.find(e=>e.id===o)||Rt[0]}var Fa=[{day:1,icon:"⭐",label:"1日目",stampColor:"#EA580C"},{day:2,icon:"🍎",label:"2日目",stampColor:"#DC2626"},{day:3,icon:"🌸",label:"3日目",stampColor:"#DB2777",milestoneLabel:"さくら",milestoneIcon:"🌸"},{day:4,icon:"🎵",label:"4日目",stampColor:"#0D9488"},{day:5,icon:"🍬",label:"5日目",stampColor:"#7C3AED",milestoneLabel:"パステル",milestoneIcon:"🍬"},{day:6,icon:"🌈",label:"6日目",stampColor:"#2563EB"},{day:7,icon:"👑",label:"7日目",stampColor:"#D97706",milestoneLabel:"うちゅう",milestoneIcon:"🚀"}];function Ba(o,e){if(o<=0)return{weekNumber:1,filledInCard:0,nextSlotIndex:1};let t=o%7;return t===0?e?{weekNumber:Math.floor((o-1)/7)+1,filledInCard:7,nextSlotIndex:0}:{weekNumber:Math.floor(o/7)+1,filledInCard:0,nextSlotIndex:1}:{weekNumber:Math.floor(o/7)+1,filledInCard:t,nextSlotIndex:e?0:t+1}}function Ps(o){let{data:e,justStampedDay:t=null,newlyUnlockedThemes:s=[]}=o,a=he(),{weekNumber:i,filledInCard:r,nextSlotIndex:n}=Ba(e.totalStamps,a),l=s.length>0?`
        <div class="stamp-unlock-banner" role="status">
          <span class="stamp-unlock-sparkle" aria-hidden="true">🎉</span>
          <div>
            <strong>ごほうびテーマ解放！</strong>
            <span>${s.map(d=>`「${Ke(d).icon} ${Ke(d).nameJa}」`).join("・")} が使えるようになったよ！</span>
          </div>
        </div>
      `:"";return`
    <div class="modal-backdrop stamp-modal-backdrop" data-stamp-action="close">
      <div class="stamp-modal" role="dialog" aria-modal="true" aria-label="デイリーログインスタンプ">
        <div class="stamp-modal-header">
          <div class="stamp-modal-heading">
            <span class="stamp-modal-badge">DAILY STAMP</span>
            <h2>📅 デイリーログインスタンプ</h2>
          </div>
          <button type="button" class="icon-close-btn" data-stamp-action="close" aria-label="とじる">✕</button>
        </div>

        <div class="stamp-modal-body">
          <div class="stamp-stats-row">
            <div class="stamp-stat-pill is-streak">
              <span class="stamp-stat-label">連続ログイン</span>
              <strong>🔥 ${e.currentStreak}日</strong>
            </div>
            <div class="stamp-stat-pill is-total">
              <span class="stamp-stat-label">ごうけい</span>
              <strong>💮 ${e.totalStamps}こ</strong>
            </div>
            <div class="stamp-stat-pill is-week">
              <span class="stamp-stat-label">スタンプカード</span>
              <strong>第${i}しゅう（${r}/7）</strong>
            </div>
          </div>

          ${l}

          <div class="stamp-cta-banner ${a?"is-done":"is-ready"}">
            ${a?`
                  <div class="stamp-cta-text">
                    <strong>✅ きょうのスタンプをゲットずみ！</strong>
                    <span>またあしたも英単語を学んでスタンプを集めよう！</span>
                  </div>
                `:`
                  <div class="stamp-cta-text">
                    <strong>きょうのスタンプがもらえるよ！</strong>
                    <span>ボタンを押すか、図鑑・ミニゲームで遊ぶと自動でおされるよ。</span>
                  </div>
                  <button type="button" class="btn-accent stamp-claim-btn" data-stamp-action="claim-today">
                    💮 きょうのスタンプをおす！
                  </button>
                `}
          </div>

          <div class="stamp-card-sheet">
            <div class="stamp-card-sheet-head">
              <span>7日間スタンプカード（第${i}しゅう）</span>
              <span>3・5・7こでテーマ解放！</span>
            </div>
            <div class="stamp-grid" role="list" aria-label="7日間スタンプカード">
              ${Fa.map(d=>{let u=d.day<=r,h=!a&&d.day===n,p=t===d.day,m=(i-1)*7+d.day,b=i===1&&!!d.milestoneLabel;return`
                  <div
                    class="stamp-cell ${u?"is-stamped":""} ${h?"is-today-target":""} ${p?"is-just-stamped":""} ${b?"has-milestone":""}"
                    role="listitem"
                    style="--stamp-color:${d.stampColor}"
                  >
                    <div class="stamp-cell-top">
                      <span class="stamp-day-label">${i===1?d.label:`${m}日目`}</span>
                      ${h?'<span class="stamp-today-tag">きょう</span>':""}
                    </div>
                    <div class="stamp-circle">
                      ${u?`
                            <div class="stamp-hanko" aria-label="スタンプ獲得済み">
                              <span class="stamp-hanko-icon">${d.icon}</span>
                              <span class="stamp-hanko-text">OK!</span>
                            </div>
                            ${p?'<span class="stamp-burst-ring" aria-hidden="true"></span>':""}
                          `:`
                            <span class="stamp-placeholder-icon" aria-hidden="true">${b?d.milestoneIcon:d.icon}</span>
                          `}
                    </div>
                    ${b?`<div class="stamp-milestone-pill ${u?"is-unlocked":""}">🎁 ${g(d.milestoneLabel||"")}</div>`:`<div class="stamp-cell-foot">${u?"ゲット！":"未獲得"}</div>`}
                  </div>
                `}).join("")}
            </div>
          </div>

          <div class="stamp-themes-section">
            <div class="stamp-themes-head">
              <h3>🎨 ごほうびテーマ（きせかえ）</h3>
              <span>スタンプを集めて背景を着せかえよう！</span>
            </div>
            <div class="theme-grid">
              ${Rt.map(d=>{let u=d.unlockDay===0||e.unlockedThemes.includes(d.id),h=e.activeTheme===d.id,p=Math.max(0,d.unlockDay-e.totalStamps);return`
                  <button
                    type="button"
                    class="theme-card ${h?"is-active":""} ${u?"is-unlocked":"is-locked"}"
                    data-stamp-action="select-theme"
                    data-theme-id="${d.id}"
                    ${u?"":"disabled"}
                    aria-pressed="${h?"true":"false"}"
                  >
                    <div class="theme-swatch" style="background:${d.previewGradient}">
                      <span class="theme-swatch-icon">${d.icon}</span>
                      ${u?"":'<span class="theme-lock-badge">🔒</span>'}
                    </div>
                    <div class="theme-card-info">
                      <strong>${g(d.nameJa)}</strong>
                      <span>${g(d.descJa)}</span>
                    </div>
                    <div class="theme-card-status">
                      ${h?'<span class="theme-pill is-equipped">✓ そうび中</span>':u?'<span class="theme-pill is-ready">これにする</span>':`<span class="theme-pill is-locked">あと${p}こ</span>`}
                    </div>
                  </button>
                `}).join("")}
            </div>
          </div>
        </div>

        <div class="stamp-modal-footer">
          <button type="button" class="btn-secondary" data-stamp-action="close">とじる</button>
        </div>
      </div>
    </div>
  `}function Hs(o){let e=o.newlyUnlockedThemes.length>0?`・${o.newlyUnlockedThemes.map(t=>`${Ke(t).icon}${Ke(t).nameJa}テーマ解放！`).join(" ")}`:"";return`
    <div class="stamp-toast" role="status" aria-live="polite">
      <div class="stamp-toast-icon" aria-hidden="true">💮</div>
      <div class="stamp-toast-body">
        <strong>きょうのスタンプをゲット！（${o.totalStamps}こめ）</strong>
        <span>連続${o.currentStreak}日目${g(e)}</span>
      </div>
      <button type="button" class="stamp-toast-btn" data-toast-action="open-stamp">みる</button>
    </div>
  `}var Ns={classic:["rgba(251, 191, 36, 0.22)","rgba(56, 189, 248, 0.20)","rgba(244, 114, 182, 0.18)","rgba(52, 211, 153, 0.20)","rgba(167, 139, 250, 0.18)"],sakura:["rgba(244, 114, 182, 0.34)","rgba(251, 146, 195, 0.36)","rgba(253, 186, 210, 0.42)","rgba(249, 168, 212, 0.30)","rgba(254, 205, 211, 0.40)"],pastel:["rgba(167, 139, 250, 0.26)","rgba(244, 114, 182, 0.22)","rgba(94, 234, 212, 0.28)","rgba(253, 224, 71, 0.26)","rgba(125, 211, 252, 0.28)"],space:["rgba(253, 224, 71, 0.55)","rgba(147, 197, 253, 0.45)","rgba(196, 181, 253, 0.42)","rgba(244, 114, 182, 0.32)","rgba(255, 255, 255, 0.50)"]},Je=class{canvas;ctx;shapes=[];width=1280;height=720;time=0;theme="classic";resizeBound;constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.resizeBound=()=>this.resize(),this.resize(),this.seedShapes(),window.addEventListener("resize",this.resizeBound)}setTheme(e){this.theme!==e&&(this.theme=e,this.seedShapes())}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=window.innerWidth||document.documentElement.clientWidth||360,s=window.innerHeight||document.documentElement.clientHeight||640;this.width=Math.max(320,t),this.height=Math.max(320,s),this.canvas.width=Math.round(this.width*e),this.canvas.height=Math.round(this.height*e),this.ctx&&this.ctx.setTransform(e,0,0,e,0,0)}seedShapes(){this.shapes=[];let e=Ns[this.theme]||Ns.classic,t=this.theme==="space"?36:26;for(let s=0;s<t;s++){let a="dot",i=(s%2===0?1:-1)*(5+s%4*2.5),r=-4-s%3*3,n=6+s%5*4.5;if(this.theme==="sakura")a=s%4===0?"star":"petal",i=8+s%5*3,r=10+s%4*4,n=7+s%4*3;else if(this.theme==="pastel"){let l=["dot","star","ring"];a=l[s%l.length],i=(s%2===0?1:-1)*(4+s%3*2),r=-6-s%4*2.5,n=7+s%5*4.8}else if(this.theme==="space")a=s%6===0?"ring":s%2===0?"star":"dot",i=(s%2===0?1:-1)*(2+s%3*1.2),r=-2-s%3*1.5,n=a==="ring"?10+s%3*4:2.5+s%4*2.2;else{let l=["dot","star","ring"];a=l[s%l.length]}this.shapes.push({x:Math.random()*this.width,y:Math.random()*this.height,r:n,vx:i,vy:r,color:e[s%e.length],kind:a,phase:s*.7,rot:s*.9%(Math.PI*2),vrot:(s%2===0?1:-1)*(.4+s%3*.25)})}}step(e){this.time+=e;for(let t of this.shapes){let s=this.theme==="sakura"?Math.sin(this.time*1.5+t.phase)*12:0;t.x+=(t.vx+s)*e,t.y+=t.vy*e,t.rot+=t.vrot*e,t.y<-30&&(t.y=this.height+30),t.y>this.height+30&&(t.y=-30),t.x<-30&&(t.x=this.width+30),t.x>this.width+30&&(t.x=-30)}}draw(){let e=this.ctx;if(!e)return;if(this.theme==="sakura"){let s=e.createLinearGradient(0,0,0,this.height);s.addColorStop(0,"#FFF5F8"),s.addColorStop(1,"#FCE7F3"),e.fillStyle=s,e.fillRect(0,0,this.width,this.height)}else if(this.theme==="pastel"){let s=e.createLinearGradient(0,0,this.width,this.height);s.addColorStop(0,"#F3EEFF"),s.addColorStop(.5,"#FDF2F8"),s.addColorStop(1,"#E6FAF5"),e.fillStyle=s,e.fillRect(0,0,this.width,this.height)}else if(this.theme==="space"){let s=e.createLinearGradient(0,0,0,this.height);s.addColorStop(0,"#141B34"),s.addColorStop(.55,"#1D274A"),s.addColorStop(1,"#26234E"),e.fillStyle=s,e.fillRect(0,0,this.width,this.height)}else e.fillStyle="#F7F4EC",e.fillRect(0,0,this.width,this.height);e.fillStyle=this.theme==="space"?"rgba(226, 232, 240, 0.14)":this.theme==="sakura"?"rgba(219, 39, 119, 0.08)":"rgba(148, 163, 184, 0.16)";let t=this.theme==="space"?54:36;for(let s=18;s<this.width;s+=t)for(let a=18;a<this.height;a+=t)e.fillRect(s,a,2,2);for(let s of this.shapes){let a=1+Math.sin(this.time*(this.theme==="space"?2.4:1.4)+s.phase)*.16,i=s.r*a;e.save(),e.translate(s.x,s.y),e.fillStyle=s.color,e.strokeStyle=s.color,s.kind==="dot"?(e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.fill()):s.kind==="ring"?(e.lineWidth=this.theme==="space"?2:2.5,e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.stroke()):s.kind==="petal"?(e.rotate(s.rot),e.beginPath(),e.moveTo(0,-i),e.bezierCurveTo(i*.85,-i*.4,i*.7,i*.75,0,i),e.bezierCurveTo(-i*.7,i*.75,-i*.85,-i*.4,0,-i),e.fill()):(e.beginPath(),e.moveTo(0,-i),e.quadraticCurveTo(0,0,i,0),e.quadraticCurveTo(0,0,0,i),e.quadraticCurveTo(0,0,-i,0),e.quadraticCurveTo(0,0,0,-i),e.fill()),e.restore()}}destroy(){window.removeEventListener("resize",this.resizeBound)}};var ge=24,Ue=class{container=null;selectedCategory="all";selectedGrade="all";searchQuery="";currentPage=0;fourLineMode="answer";revealedIds=new Set;modalWordId=null;modalRevealed=!1;onStatsChanged;constructor(e){this.onStatsChanged=e}mount(e){this.container=e,this.fourLineMode=S().preferredFourLineMode,this.revealedIds.clear(),this.modalWordId=null,this.currentPage=0,this.render()}unmount(){c.stopSpeech(),this.container&&(this.container.onclick=null),this.container=null,this.modalWordId=null}onKeyDown(e){if(this.modalWordId){if(e.key==="Escape")this.modalWordId=null,this.renderModalOnly();else if(e.key==="ArrowRight")this.stepModal(1);else if(e.key==="ArrowLeft")this.stepModal(-1);else if(e.key===" "){e.preventDefault();let t=Ce(this.modalWordId),s=this.container?.querySelector('[data-action="modal-speak"]');t&&c.speakWord(t.en,{triggerEl:s})}}}getFilteredWords(){let e=this.searchQuery.trim().toLowerCase();return $.filter(t=>this.selectedCategory!=="all"&&t.category!==this.selectedCategory||this.selectedGrade!=="all"&&se(t.grade)!==this.selectedGrade?!1:e?t.en.toLowerCase().includes(e)||t.ja.includes(e)||t.phonetic.includes(e):!0)}stepModal(e){let t=this.getFilteredWords();if(t.length===0||!this.modalWordId)return;let a=(t.findIndex(n=>n.id===this.modalWordId)+e+t.length)%t.length,i=t[a];this.modalWordId=i.id,this.modalRevealed=!1,this.currentPage=Math.floor(a/ge),c.playSfx("flip"),P(this.modalWordId),this.onStatsChanged(),this.updateGridAndModal();let r=this.container?.querySelector('[data-action="modal-speak"]');c.speakWord(i.en,{delayMs:140,triggerEl:r})}renderPaginationBar(e,t,s){if(e===0)return"";let a=t*ge+1,i=Math.min(e,(t+1)*ge);return`
      <div class="enc-pagination" role="navigation" aria-label="ページ切り替え">
        <button type="button" class="btn-secondary btn-sm" data-action="page-prev" ${t<=0?"disabled":""}>◀ まえのページ</button>
        <div class="enc-page-info">
          <strong>${t+1} / ${s} ページ</strong>
          <span class="enc-page-range">（${e}語中 ${a}〜${i}語）</span>
        </div>
        <button type="button" class="btn-secondary btn-sm" data-action="page-next" ${t>=s-1?"disabled":""}>つぎのページ ▶</button>
      </div>
    `}renderGridContent(e){let t=S(),s=new Set(t.studiedWordIds),a=Math.max(1,Math.ceil(e.length/ge));this.currentPage>=a&&(this.currentPage=a-1),this.currentPage<0&&(this.currentPage=0);let i=this.currentPage*ge,r=e.slice(i,i+ge),n=r.length>0?r.map(d=>ss({word:d,fourLineMode:this.fourLineMode,revealed:this.revealedIds.has(d.id),studied:s.has(d.id),extraClass:"is-clickable"})).join(""):`<div class="empty-state">「${g(this.searchQuery)}」に合うカードが見つかりませんでした。</div>`,l=a>1?this.renderPaginationBar(e.length,this.currentPage,a):"";return{gridHtml:n,pagTop:l,pagBottom:l}}renderModalHtml(e){if(!this.modalWordId)return"";let t=e.find(a=>a.id===this.modalWordId)||Ce(this.modalWordId);if(!t)return"";let s=Math.max(0,e.findIndex(a=>a.id===t.id));return as(t,this.fourLineMode,this.modalRevealed,s,Math.max(1,e.length))}updateGridAndModal(){if(!this.container)return;let e=this.getFilteredWords(),{gridHtml:t,pagTop:s,pagBottom:a}=this.renderGridContent(e),i=this.container.querySelector(".enc-grid"),r=this.container.querySelector(".enc-pag-top"),n=this.container.querySelector(".enc-pag-bottom"),l=this.container.querySelector(".enc-result-count"),d=this.container.querySelector(".guide-progress-val"),u=this.container.querySelector(".enc-modal-slot");i&&(i.innerHTML=t),r&&(r.innerHTML=s),n&&(n.innerHTML=a),l&&(l.textContent=`${e.length}語`),d&&(d.textContent=`${S().studiedWordIds.length} / ${$.length}`),u&&(u.innerHTML=this.renderModalHtml(e))}renderModalOnly(){if(!this.container)return;let e=this.getFilteredWords(),t=this.container.querySelector(".enc-modal-slot");t&&(t.innerHTML=this.renderModalHtml(e))}render(){if(!this.container)return;let e=this.getFilteredWords(),t=S(),s=y("encyclopedia"),{gridHtml:a,pagTop:i,pagBottom:r}=this.renderGridContent(e);this.container.innerHTML=`
      <section class="mode-view encyclopedia-view">
        <div class="guide-banner" style="--guide-accent:${s.accent}; --guide-bg:${s.softBg}">
          <img class="guide-avatar" src="${s.image}" alt="${s.nameJa}" />
          <div class="guide-bubble">
            <span class="guide-name">${s.nameJa}</span>
            <p class="guide-text">${s.greeting}</p>
          </div>
          <div class="guide-progress">
            <span class="guide-progress-label">学習済み</span>
            <strong class="guide-progress-val">${t.studiedWordIds.length} / ${$.length}</strong>
          </div>
        </div>

        <div class="enc-toolbar">
          <div class="enc-search-wrap">
            <input type="search" class="enc-search-input" placeholder="たんごを検索（例: apple / りんご）" value="${g(this.searchQuery)}" aria-label="単語を検索" />
          </div>
          <div class="enc-mode-wrap">
            <span class="enc-mode-label">4線表示：</span>
            <div class="segmented-control">
              <button type="button" class="seg-btn ${this.fourLineMode==="answer"?"is-active":""}" data-action="set-4line" data-mode="answer">答えあり</button>
              <button type="button" class="seg-btn ${this.fourLineMode==="hint"?"is-active":""}" data-action="set-4line" data-mode="hint">ヒント</button>
              <button type="button" class="seg-btn ${this.fourLineMode==="hidden"?"is-active":""}" data-action="set-4line" data-mode="hidden">答えなし</button>
            </div>
          </div>
        </div>

        <div class="enc-grade-row">
          <span class="enc-mode-label">学年めやす：</span>
          <div class="segmented-control">
            ${U.map(n=>`<button type="button" class="seg-btn ${this.selectedGrade===n?"is-active":""}" data-action="set-grade" data-grade="${n}">${N[n]}</button>`).join("")}
          </div>
          <span class="enc-result-pill">表示中：<strong class="enc-result-count">${e.length}語</strong></span>
        </div>

        <div class="category-strip" role="tablist" aria-label="カテゴリ">
          <button type="button" class="cat-chip ${this.selectedCategory==="all"?"is-active":""}" data-action="set-cat" data-cat="all">
            <span>すべて</span>
            <span class="cat-chip-count">${ft("all",this.selectedGrade)}</span>
          </button>
          ${L.map(n=>{let l=ft(n.id,this.selectedGrade);return`<button type="button" class="cat-chip ${this.selectedCategory===n.id?"is-active":""}" data-action="set-cat" data-cat="${n.id}" style="--chip-color:${n.color}; --chip-bg:${n.softBg}">
              <span class="cat-chip-icon">${n.iconSvg}</span>
              <span>${n.labelJa}</span>
              <span class="cat-chip-count">${l}</span>
            </button>`}).join("")}
        </div>

        <div class="enc-pag-top">${i}</div>

        <div class="enc-grid">${a}</div>

        <div class="enc-pag-bottom">${r}</div>

        <div class="enc-modal-slot">${this.renderModalHtml(e)}</div>
      </section>
    `,this.bindEvents()}bindEvents(){if(!this.container)return;let e=this.container.querySelector(".enc-search-input");e&&(e.oninput=()=>{this.searchQuery=e.value,this.currentPage=0,this.updateGridAndModal()}),this.container.onclick=t=>{let s=t.target;if(!s)return;let a=s.closest("[data-action]");if(a){let r=a.dataset.action;if(r==="set-cat"){this.selectedCategory=a.dataset.cat||"all",this.currentPage=0,c.playSfx("tap"),this.render();return}if(r==="set-grade"){this.selectedGrade=a.dataset.grade||"all",this.currentPage=0,c.playSfx("tap"),this.render();return}if(r==="page-prev"){this.currentPage>0&&(this.currentPage-=1,c.playSfx("tap"),this.updateGridAndModal(),this.container&&(this.container.scrollTop=0));return}if(r==="page-next"){let n=Math.max(1,Math.ceil(this.getFilteredWords().length/ge));this.currentPage<n-1&&(this.currentPage+=1,c.playSfx("tap"),this.updateGridAndModal(),this.container&&(this.container.scrollTop=0));return}if(r==="set-4line"||r==="modal-mode"){let n=a.dataset.mode;n&&(this.fourLineMode=n,this.revealedIds.clear(),this.modalRevealed=!1,F(l=>{l.preferredFourLineMode=n}),c.playSfx("tap"),this.render());return}if(r==="speak"||r==="modal-speak"){t.stopPropagation();let n=a.dataset.wordId,l=n?Ce(n):void 0;if(l){c.speakWord(l.en,{triggerEl:a}),P(l.id),this.onStatsChanged();let d=this.container?.querySelector(".guide-progress-val");d&&(d.textContent=`${S().studiedWordIds.length} / ${$.length}`)}return}if(r==="reveal"){t.stopPropagation();let n=a.dataset.wordId;if(n&&this.fourLineMode!=="answer"){this.revealedIds.has(n)?this.revealedIds.delete(n):(this.revealedIds.add(n),c.playSfx("reveal"),P(n),this.onStatsChanged()),this.updateGridAndModal();return}}if(r==="modal-reveal"){this.fourLineMode!=="answer"&&(this.modalRevealed=!this.modalRevealed,this.modalRevealed&&c.playSfx("reveal"),this.renderModalOnly());return}if(r==="modal-prev"){this.stepModal(-1);return}if(r==="modal-next"){this.stepModal(1);return}if(r==="close-modal"){(s===a||a.classList.contains("icon-close-btn"))&&(this.modalWordId=null,c.stopSpeech(),c.playSfx("tap"),this.renderModalOnly());return}}let i=s.closest(".vocab-card[data-word-id]");if(i&&!this.modalWordId){let r=i.dataset.wordId;if(r){this.modalWordId=r,this.modalRevealed=!1,c.playSfx("flip");let n=Ce(r);if(n&&(P(n.id),this.onStatsChanged()),this.updateGridAndModal(),n){let l=this.container?.querySelector('[data-action="modal-speak"]');c.speakWord(n.en,{delayMs:140,triggerEl:l})}}}}}};var Aa=[{value:10,label:"10まい"},{value:20,label:"20まい"},{value:30,label:"30まい"},{value:"all",label:"ぜんぶ"}],Ve=class{container=null;category="all";gradeBand="all";deckSize=10;autoSpeakOnFlip=!0;phase="ready";sessionDeck=[];passQueue=[];passIndex=0;reviewQueue=[];knownIds=new Set;everMissedIds=new Set;passNumber=1;isFlipped=!1;score=0;combo=0;maxCombo=0;isNewBest=!1;feedbackText="";feedbackType="neutral";cardAnimClass="";callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.score=0,this.combo=0,this.maxCombo=0,this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.container=null}onKeyDown(e){if(this.phase==="playing")if(e.key===" "||e.key==="Enter"||e.key==="ArrowUp"||e.key==="ArrowDown")e.preventDefault(),this.toggleFlip();else if(e.key==="ArrowRight"||e.key==="1"||e.key.toLowerCase()==="o"){e.preventDefault();let t=this.container?.querySelector('[data-action="fc-know"]');this.handleKnow(t)}else e.key==="ArrowLeft"||e.key==="2"||e.key.toLowerCase()==="x"?(e.preventDefault(),this.handleReview()):e.key.toLowerCase()==="r"&&(e.preventDefault(),this.speakCurrent(0,.88))}getCurrentWord(){return this.passQueue[this.passIndex]||null}getFilteredPool(){return Q(this.category,this.gradeBand)}getEffectiveDeckCount(e){return this.deckSize==="all"?e:Math.min(e,this.deckSize)}speakCurrent(e=0,t=.88,s){let a=this.getCurrentWord();if(!a)return;let i=s??this.container?.querySelector('[data-action="fc-speak"]');c.speakWord(a.en,{delayMs:e,rate:t,triggerEl:i})}startSession(){let e=this.getFilteredPool();if(e.length===0)return;w.dismiss(),k.clear(),c.stopSpeech();let t=this.getEffectiveDeckCount(e.length);this.sessionDeck=js(e).slice(0,t),this.passQueue=[...this.sessionDeck],this.passIndex=0,this.reviewQueue=[],this.knownIds.clear(),this.everMissedIds.clear(),this.passNumber=1,this.isFlipped=!1,this.score=0,this.combo=0,this.maxCombo=0,this.isNewBest=!1,this.feedbackText=y("flashcard").greeting,this.feedbackType="neutral",this.cardAnimClass="is-entering",this.phase="playing",this.callbacks.onStateChange(0,0,!1),c.playSfx("tap"),this.render()}startReviewPass(){this.reviewQueue.length!==0&&(w.dismiss(),k.clear(),c.stopSpeech(),this.passQueue=js(this.reviewQueue),this.reviewQueue=[],this.passIndex=0,this.passNumber+=1,this.isFlipped=!1,this.feedbackText=`${this.passNumber}かいめの復習スタート！こんどは わかるかな？`,this.feedbackType="neutral",this.cardAnimClass="is-entering",this.phase="playing",c.playSfx("tap"),this.render())}toggleFlip(){if(this.phase!=="playing")return;this.isFlipped=!this.isFlipped,c.playSfx("flip");let e=this.container?.querySelector(".fc-card");e&&(e.classList.toggle("is-flipped",this.isFlipped),e.setAttribute("aria-pressed",this.isFlipped?"true":"false"));let t=this.container?.querySelector('[data-action="fc-flip-btn"]');t&&(t.textContent=this.isFlipped?"↺ おもてにもどす":"↻ うらをみる（こたえ）"),this.isFlipped&&this.autoSpeakOnFlip&&this.speakCurrent(160,.88)}handleKnow(e){if(this.phase!=="playing")return;let t=this.getCurrentWord();if(!t)return;c.stopSpeech(),this.knownIds.add(t.id),this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo),this.score+=100+Math.min(50,(this.combo-1)*10);let s=y("flashcard");this.feedbackText=this.combo>=3?`${this.combo}れんぞく「わかる」！${s.cheerCorrect[this.knownIds.size%s.cheerCorrect.length]}`:s.cheerCorrect[this.knownIds.size%s.cheerCorrect.length],this.feedbackType="good",P(t.id),B("flashcard",!0),c.playComboSfx(this.combo),this.callbacks.onStateChange(this.score,this.combo,!1),this.combo>=2&&e&&k.trigger(this.combo,e),this.advanceCard()}handleReview(){if(this.phase!=="playing")return;let e=this.getCurrentWord();if(!e)return;c.stopSpeech(),this.reviewQueue.some(s=>s.id===e.id)||this.reviewQueue.push(e),this.everMissedIds.add(e.id),this.combo=0;let t=y("flashcard");this.feedbackText=`「${e.en}（${e.ja}）」を もういちどリストに入れたよ！${t.cheerTryAgain[this.reviewQueue.length%t.cheerTryAgain.length]}`,this.feedbackType="bad",B("flashcard",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.advanceCard()}advanceCard(){if(this.isFlipped=!1,this.passIndex+1<this.passQueue.length){this.passIndex+=1,this.cardAnimClass="is-entering",this.render();return}if(this.reviewQueue.length>0){this.phase="pass-summary",c.playSfx("reveal"),this.render();return}this.finishSession()}finishSession(){c.stopSpeech(),k.clear(),this.phase="result";let e=this.sessionDeck.length,t=this.everMissedIds.size===0&&e>0,s=e-this.everMissedIds.size,a=e>0?Math.round(s/e*100):100,i=S();e>i.flashcardBestKnown&&(this.isNewBest=!0,F(r=>{r.flashcardBestKnown=Math.max(r.flashcardBestKnown,e)})),K("flashcard",t),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),w.show({badgeText:t?"★ PERFECT FLASHCARDS ★":"★ ALL CARDS MASTERED ★",title:t?"パーフェクト！ぜんぶ1回でわかった！":"ぜんぶの単語が「わかる」になったよ！",subtitle:t?`${e}まい ぜんぶ一発でクリア！すごい記憶力だね！`:`さいごまで あきらめずに ${e}まい マスターしたよ！`,stats:[{label:"マスターした単語",value:`${e}まい`},{label:"1かいめ正答率",value:`${a}%`},{label:"かかったラウンド",value:`${this.passNumber}かい`}],primaryLabel:"もういちど挑戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startSession()})}render(){if(!this.container)return;let e=y("flashcard"),t=S();if(this.phase==="ready"){let s=this.getFilteredPool(),a=this.getEffectiveDeckCount(s.length),i=t.studyRecord.modeClears.flashcard;this.container.innerHTML=`
        <section class="mode-view flashcard-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">暗記カードテスト</h2>
                <p class="setup-desc">じぶんのペースでカードを1まいずつめくって確認しよう！「<strong>わかる</strong>」と「<strong>もういちど</strong>」に仕分けて、苦手な単語をくりかえし復習できるよ。</p>
                <div class="best-pill-row">
                  <span class="best-pill">さいこう達成：<strong>${t.flashcardBestKnown>0?`${t.flashcardBestKnown}まい`:"まだなし"}</strong></span>
                  <span class="best-pill">クリア回数：<strong>${i}かい</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カードのかず</label>
              <div class="segmented-control">
                ${Aa.map(r=>`<button type="button" class="seg-btn ${this.deckSize===r.value?"is-active":""}" data-action="fc-size" data-size="${r.value}">${r.label}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${U.map(r=>`<button type="button" class="seg-btn ${this.gradeBand===r?"is-active":""}" data-action="fc-grade" data-grade="${r}">${N[r]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ（たいしょう：<strong>${s.length}語</strong>）</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="fc-cat" data-cat="all">すべて</button>
                ${L.map(r=>`<button type="button" class="cat-chip ${this.category===r.id?"is-active":""}" data-action="fc-cat" data-cat="${r.id}" style="--chip-color:${r.color}; --chip-bg:${r.softBg}">${r.labelJa}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="fc-toggle-row">
                <input type="checkbox" data-action="fc-autospeak" ${this.autoSpeakOnFlip?"checked":""} />
                <span>カードをめくったときに英語の発音を自動で再生する</span>
              </label>
            </div>

            ${s.length===0?'<div class="fc-empty-notice">この学年とカテゴリの組み合わせには単語がないよ。ほかの条件をえらんでね！</div>':""}

            <div class="setup-actions">
              <button
                type="button"
                class="btn-primary btn-lg"
                data-action="fc-start"
                ${s.length===0?"disabled":""}
              >
                ${s.length===0?"単語をえらんでね":`${a}まいで テストをスタート！`}
              </button>
            </div>
          </div>
        </section>
      `}else if(this.phase==="playing"){let s=this.getCurrentWord(),a=le[s.category],i=this.sessionDeck.length,r=this.passQueue.length-this.passIndex,n=this.knownIds.size,l=this.reviewQueue.length,d=i>0?Math.round(n/i*100):0,u=this.cardAnimClass;this.cardAnimClass="",this.container.innerHTML=`
        <section class="mode-view flashcard-view is-playing">
          <div class="game-hud-bar fc-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">${this.passNumber>1?`復習 ${this.passNumber}かいめ`:"のこり"}</span>
              <strong class="hud-val">${this.passIndex+1} / ${this.passQueue.length}<span class="fc-hud-sub">（あと${r}）</span></strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">わかる</span>
              <strong class="hud-val fc-val-know">${n}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">もういちど</span>
              <strong class="hud-val fc-val-review">${l}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">れんぞく</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${J(this.combo)}
              </div>
            </div>
            <button type="button" class="btn-ghost btn-sm" data-action="fc-setup">やりなおす</button>
          </div>

          <div class="fc-progress-wrap" aria-label="マスター進捗 ${d}%">
            <div class="fc-progress-track">
              <div class="fc-progress-fill" style="width:${d}%"></div>
            </div>
            <span class="fc-progress-label">わかる ${n} / ${i}まい</span>
          </div>

          <div class="fc-stage">
            <div class="fc-card-scene ${u}">
              <div
                class="fc-card ${this.isFlipped?"is-flipped":""}"
                role="button"
                tabindex="0"
                aria-pressed="${this.isFlipped?"true":"false"}"
                aria-label="カードをめくる"
                data-action="fc-flip"
                style="--cat-color:${a.color}; --cat-bg:${a.softBg}"
              >
                <div class="fc-card-face fc-card-front">
                  <div class="fc-card-top">
                    <span class="fc-cat-pill">${a.labelJa}</span>
                    <span class="fc-grade-pill">${N[se(s.grade)]}</span>
                    <span class="fc-side-tag">おもて</span>
                  </div>

                  <div class="fc-front-art">
                    ${j(s.illustrationKey,s)}
                  </div>

                  <div class="fc-front-word">${g(s.en)}</div>

                  <div class="fc-front-fourline">
                    ${q({word:s.en,mode:"answer",compact:!1})}
                  </div>

                  <div class="fc-tap-hint">
                    <span>↻ タップして うら（日本語・発音）をみる</span>
                  </div>
                </div>

                <div class="fc-card-face fc-card-back">
                  <div class="fc-card-top">
                    <span class="fc-cat-pill">${a.labelJa}</span>
                    <span class="fc-grade-pill">${N[se(s.grade)]}</span>
                    <span class="fc-side-tag is-back">うら・こたえ</span>
                  </div>

                  <div class="fc-back-body">
                    <div class="fc-back-ja-kicker">にほんご</div>
                    <div class="fc-back-ja">${g(s.ja)}</div>
                    <div class="fc-back-divider"></div>
                    <div class="fc-back-en">${g(s.en)}</div>
                    <div class="fc-back-phonetic">発音のめやす：${g(s.phonetic)}</div>

                    <div class="fc-back-audio-row">
                      <button type="button" class="btn-speak-large fc-speak-btn" data-action="fc-speak">
                        ${I}
                        <span>発音を聴く</span>
                      </button>
                      <button type="button" class="btn-secondary btn-sm fc-slow-btn" data-action="fc-speak-slow" title="ゆっくり再生する">
                        🐢 ゆっくり
                      </button>
                    </div>
                  </div>

                  <div class="fc-back-fourline">
                    ${q({word:s.en,mode:"answer",compact:!0})}
                  </div>

                  <div class="fc-tap-hint">
                    <span>↺ カードをタップでおもてにもどる</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="fc-controls-panel">
              <button type="button" class="btn-secondary fc-flip-toggle-btn" data-action="fc-flip-btn">
                ${this.isFlipped?"↺ おもてにもどす":"↻ うらをみる（こたえ）"}
              </button>

              <div class="fc-sort-actions">
                <button type="button" class="fc-btn-review" data-action="fc-review">
                  <span class="fc-btn-icon" aria-hidden="true">↺</span>
                  <span class="fc-btn-text">
                    <strong>もういちど</strong>
                    <small>あとで復習する</small>
                  </span>
                </button>
                <button type="button" class="fc-btn-know" data-action="fc-know">
                  <span class="fc-btn-icon" aria-hidden="true">○</span>
                  <span class="fc-btn-text">
                    <strong>わかる！</strong>
                    <small>おぼえたよ</small>
                  </span>
                </button>
              </div>
            </div>

            <div class="fc-guide-bar">
              <img class="prompt-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="karuta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
            </div>
          </div>
        </section>
      `}else if(this.phase==="pass-summary"){let s=this.sessionDeck.length,a=this.knownIds.size,i=this.reviewQueue.length;this.container.innerHTML=`
        <section class="mode-view flashcard-view">
          <div class="result-card fc-summary-card">
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">ラウンド ${this.passNumber} おわり！</h2>
            <p class="fc-summary-sub">あと <strong>${i}まい</strong> おぼえたら ぜんぶクリアだよ！もういちど復習してみよう！</p>

            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>わかる</span>
                <strong class="fc-val-know">${a} / ${s}まい</strong>
              </div>
              <div class="result-stat-box">
                <span>もういちど</span>
                <strong class="fc-val-review">${i}まい</strong>
              </div>
            </div>

            <div class="fc-review-box">
              <div class="fc-review-box-title">もういちど復習する単語（${i}語）</div>
              <div class="fc-word-list">
                ${this.reviewQueue.map(r=>`
                      <div class="fc-word-row">
                        <span class="fc-word-en">${g(r.en)}</span>
                        <span class="fc-word-ja">${g(r.ja)}</span>
                        <button type="button" class="vocab-speak-btn" data-action="fc-speak-id" data-word-id="${r.id}" aria-label="${g(r.en)}の発音を聴く">${I}</button>
                      </div>
                    `).join("")}
              </div>
            </div>

            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="fc-start-review">「もういちど」の ${i}まい を復習する ▶</button>
              <button type="button" class="btn-secondary" data-action="fc-start">最初からやりなおす</button>
              <button type="button" class="btn-ghost" data-action="fc-setup">設定をかえる</button>
            </div>
          </div>
        </section>
      `}else{let s=this.sessionDeck.length,a=this.everMissedIds.size===0&&s>0,i=s-this.everMissedIds.size,r=s>0?Math.round(i/s*100):100;this.container.innerHTML=`
        <section class="mode-view flashcard-view">
          <div class="result-card fc-summary-card">
            ${a?'<div class="perfect-ribbon">★ パーフェクト！全カード1回でクリア ★</div>':""}
            ${this.isNewBest?'<div class="new-best-ribbon">NEW RECORD! さいこう枚数こうしん！</div>':""}
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">暗記カードテスト クリア！</h2>
            <p class="fc-summary-sub">えらんだ <strong>${s}まい</strong> すべての単語が「わかる」になったよ！おつかれさま！</p>

            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>マスターした単語</span>
                <strong class="fc-val-know">${s} まい</strong>
              </div>
              <div class="result-stat-box">
                <span>1かいめ正答率</span>
                <strong>${r}%</strong>
              </div>
              <div class="result-stat-box">
                <span>かかったラウンド</span>
                <strong>${this.passNumber} かい</strong>
              </div>
              <div class="result-stat-box">
                <span>最大れんぞく</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
            </div>

            <div class="fc-review-box">
              <div class="fc-review-box-title">きょう確認した単語（${s}語）</div>
              <div class="fc-word-list">
                ${this.sessionDeck.map(n=>`
                      <div class="fc-word-row">
                        <span class="fc-word-en">${g(n.en)}</span>
                        <span class="fc-word-ja">${g(n.ja)}</span>
                        <button type="button" class="vocab-speak-btn" data-action="fc-speak-id" data-word-id="${n.id}" aria-label="${g(n.en)}の発音を聴く">${I}</button>
                      </div>
                    `).join("")}
              </div>
            </div>

            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="fc-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="fc-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="fc-home">ホームへ</button>
            </div>
          </div>
        </section>
      `}this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let s=e.target?.closest("[data-action]");if(!s)return;let a=s.dataset.action;if(a==="fc-size"){let i=s.dataset.size;this.deckSize=i==="all"?"all":Number(i)||10,c.playSfx("tap"),this.render()}else if(a==="fc-grade")this.gradeBand=s.dataset.grade||"all",c.playSfx("tap"),this.render();else if(a==="fc-cat")this.category=s.dataset.cat||"all",c.playSfx("tap"),this.render();else if(a==="fc-autospeak"){let i=s;this.autoSpeakOnFlip=!!i.checked,c.playSfx("tap")}else if(a==="fc-start")this.startSession();else if(a==="fc-start-review")this.startReviewPass();else if(a==="fc-setup")c.stopSpeech(),w.dismiss(),k.clear(),this.phase="ready",this.combo=0,this.callbacks.onStateChange(0,0,!1),c.playSfx("tap"),this.render();else if(a==="fc-home")this.callbacks.onExitHome();else if(a==="fc-flip"||a==="fc-flip-btn")this.toggleFlip();else if(a==="fc-speak")e.stopPropagation(),this.speakCurrent(0,.88,s);else if(a==="fc-speak-slow")e.stopPropagation(),this.speakCurrent(0,.65,s);else if(a==="fc-know")this.handleKnow(s);else if(a==="fc-review")this.handleReview();else if(a==="fc-speak-id"){let i=s.dataset.wordId,r=this.sessionDeck.find(n=>n.id===i);r&&c.speakWord(r.en,{triggerEl:s})}})}};function js(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}var Qe=10,Wt=4,Ze=class{container=null;category="all";gradeBand="all";phase="ready";queue=[];qIndex=0;choices=[];answered=!1;pickedWordId=null;lastWasCorrect=!1;score=0;correctCount=0;combo=0;maxCombo=0;isNewBest=!1;feedbackText="";feedbackType="neutral";callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.score=0,this.correctCount=0,this.combo=0,this.maxCombo=0,this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.container=null}onKeyDown(e){if(this.phase==="playing")if(this.answered)(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.nextQuestion());else if(e.key>="1"&&e.key<="4"){let t=Number(e.key)-1,s=this.choices[t];if(s){e.preventDefault();let a=this.container?.querySelector(`[data-action="listen-pick"][data-word-id="${s.id}"]`);this.handlePick(s.id,a)}}else e.key.toLowerCase()==="r"&&(e.preventDefault(),this.speakTarget(0,.88))}getTargetWord(){return this.queue[this.qIndex]||null}getFilteredPool(){let e=z(this.category);return this.gradeBand==="all"?[...e]:e.filter(t=>se(t.grade)===this.gradeBand)}speakTarget(e=0,t=.88,s){let a=this.getTargetWord();if(!a)return;let i=s??this.container?.querySelector('[data-action="listen-speak"]');c.speakWord(a.en,{delayMs:e,rate:t,triggerEl:i})}startRound(){w.dismiss(),k.clear();let e=this.getFilteredPool();if(e.length<Qe){let t=z(this.category).filter(s=>!e.some(a=>a.id===s.id));e=[...e,...Ae(t)]}if(e.length<Qe){let t=$.filter(s=>!e.some(a=>a.id===s.id));e=[...e,...Ae(t)]}this.queue=Ae(e).slice(0,Qe),this.qIndex=0,this.score=0,this.correctCount=0,this.combo=0,this.maxCombo=0,this.isNewBest=!1,this.phase="playing",this.prepareQuestion(),this.callbacks.onStateChange(0,0,!1),c.playSfx("tap"),this.render(),this.speakTarget(150,.88)}prepareQuestion(){let e=this.getTargetWord();if(!e)return;this.answered=!1,this.pickedWordId=null,this.lastWasCorrect=!1,this.feedbackText=y("listening").greeting,this.feedbackType="neutral";let t=[],s=new Set([e.id]),a=i=>{for(let r of Ae(i)){if(t.length>=Wt-1)break;s.has(r.id)||(s.add(r.id),t.push(r))}};a(this.getFilteredPool()),t.length<Wt-1&&a(z(e.category)),t.length<Wt-1&&a($),this.choices=Ae([e,...t])}handlePick(e,t){if(this.phase!=="playing"||this.answered)return;let s=this.getTargetWord();if(!s)return;this.answered=!0,this.pickedWordId=e;let a=y("listening");if(e===s.id){this.lastWasCorrect=!0,this.correctCount+=1,this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo);let i=Math.min(50,(this.combo-1)*10);this.score+=100+i,this.feedbackText=this.combo>=3?`${this.combo}コンボ！すばらしいリスニング力だね！`:a.cheerCorrect[this.correctCount%a.cheerCorrect.length],this.feedbackType="good",P(s.id),B("listening",!0),c.playComboSfx(this.combo),this.callbacks.onStateChange(this.score,this.combo,!1),this.render();let r=this.container?.querySelector(".listening-card.is-correct")??t;k.trigger(this.combo,r)}else this.lastWasCorrect=!1,this.combo=0,this.feedbackText=`${a.cheerTryAgain[this.qIndex%a.cheerTryAgain.length]} せいかいは「${s.en}（${s.ja}）」だよ！`,this.feedbackType="bad",B("listening",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.render()}nextQuestion(){this.phase==="playing"&&(this.qIndex+1>=this.queue.length?this.finishRound():(this.qIndex+=1,this.prepareQuestion(),c.playSfx("flip"),this.render(),this.speakTarget(150,.88)))}finishRound(){c.stopSpeech(),k.clear(),this.phase="result";let e=S();this.score>e.listeningBestScore&&(this.isNewBest=!0,F(s=>{s.listeningBestScore=Math.max(s.listeningBestScore,this.score)}));let t=this.correctCount===this.queue.length&&this.queue.length>0;K("listening",t),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),t?w.show({badgeText:"★ PERFECT LISTENING ★",title:"パーフェクト！全問せいかい！",subtitle:`${this.queue.length}もん ぜんぶ聞きとれたよ！すごい耳だね！`,stats:[{label:"せいかい数",value:`${this.correctCount} / ${this.queue.length}`},{label:"スコア",value:`${this.score}てん`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()}):c.playSfx("clear")}render(){if(!this.container)return;let e=y("listening"),t=S();if(this.phase==="ready"){let s=["all","3-4","5-6"];this.container.innerHTML=`
        <section class="mode-view listening-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">リスニングクイズ</h2>
                <p class="setup-desc">ネイティブの英語音声を聴いて、正しいイラストのカードを選ぼう！全<strong>${Qe}もん</strong>に挑戦してパーフェクトをめざそう！</p>
                <div class="best-pill-row">
                  <span class="best-pill">自己ベスト：<strong>${t.listeningBestScore}てん</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${s.map(a=>`<button type="button" class="seg-btn ${this.gradeBand===a?"is-active":""}" data-action="listen-grade" data-grade="${a}">${N[a]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="listen-cat" data-cat="all">すべて（おすすめ）</button>
                ${L.map(a=>`<button type="button" class="cat-chip ${this.category===a.id?"is-active":""}" data-action="listen-cat" data-cat="${a.id}" style="--chip-color:${a.color}; --chip-bg:${a.softBg}">${a.labelJa}</button>`).join("")}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="listen-start">10問クイズをスタート！</button>
            </div>
          </div>
        </section>
      `}else if(this.phase==="playing"){let s=this.getTargetWord(),a=(this.qIndex+(this.answered?1:0))/this.queue.length*100;this.container.innerHTML=`
        <section class="mode-view listening-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">もんだい</span>
              <strong class="hud-val">${this.qIndex+1} / ${this.queue.length}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">せいかい</span>
              <strong class="hud-val">${this.correctCount}もん</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">スコア</span>
              <strong class="hud-val">${this.score}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${J(this.combo)}
              </div>
            </div>
          </div>

          <div class="listening-progress-track">
            <div class="listening-progress-fill" style="width:${a}%"></div>
          </div>

          <div class="listening-prompt-bar">
            <img class="prompt-char" src="${e.image}" alt="${e.nameJa}" />
            <div class="listening-prompt-main">
              <div class="listening-prompt-controls">
                <button type="button" class="btn-speak-large btn-listen-main" data-action="listen-speak">
                  ${I}
                  <span>もういちど聴く</span>
                </button>
                <button type="button" class="btn-secondary btn-sm btn-listen-slow" data-action="listen-speak-slow" title="ゆっくり再生する">
                  🐢 ゆっくり聴く
                </button>
              </div>
              <div class="karuta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
            </div>
            ${this.answered?`<div class="listening-next-wrap">
                    <button type="button" class="btn-primary btn-lg" data-action="listen-next">${this.qIndex+1>=this.queue.length?"けっかをみる ▶":"つぎのもんだい ▶"}</button>
                  </div>`:""}
          </div>

          <div class="listening-grid">
            ${this.choices.map((i,r)=>{let n=i.id===s.id,l=i.id===this.pickedWordId,d=this.answered&&(n||l),u="",h="";return this.answered&&(n?(u="is-correct",h='<span class="listening-result-badge is-good">○ せいかい！</span>'):l?(u="is-wrong",h='<span class="listening-result-badge is-bad">× ちがうよ</span>'):u="is-dimmed"),`
                  <button
                    type="button"
                    class="listening-card ${u} ${d?"is-revealed":""}"
                    data-action="listen-pick"
                    data-word-id="${i.id}"
                    ${this.answered?'aria-disabled="true"':""}
                  >
                    <div class="listening-card-top">
                      <span class="listening-choice-num">${r+1}</span>
                      ${h}
                    </div>
                    <div class="listening-card-art">
                      ${j(i.illustrationKey,i)}
                    </div>
                    ${d?`<div class="listening-card-reveal">
                            <div class="listening-reveal-en">${g(i.en)}</div>
                            <div class="listening-reveal-ja">${g(i.ja)}</div>
                            <div class="listening-reveal-4line">
                              ${q({word:i.en,mode:"answer",compact:!0})}
                            </div>
                          </div>`:'<div class="listening-card-prompt">イラストを選んでタップ</div>'}
                  </button>
                `}).join("")}
          </div>
        </section>
      `}else{let s=this.correctCount===this.queue.length&&this.queue.length>0;this.container.innerHTML=`
        <section class="mode-view listening-view">
          <div class="result-card">
            ${s?'<div class="perfect-ribbon">★ パーフェクト！全問せいかい ★</div>':""}
            ${this.isNewBest?'<div class="new-best-ribbon">NEW RECORD! 自己ベストこうしん！</div>':""}
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">リスニングクイズ クリア！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>せいかい数</span>
                <strong>${this.correctCount} / ${this.queue.length}</strong>
              </div>
              <div class="result-stat-box">
                <span>スコア</span>
                <strong>${this.score} てん</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
              <div class="result-stat-box">
                <span>自己ベスト</span>
                <strong>${t.listeningBestScore} てん</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="listen-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="listen-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="listen-home">ホームへ</button>
            </div>
          </div>
        </section>
      `}this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target?.closest("[data-action]");if(!t)return;let s=t.dataset.action;if(s==="listen-grade")this.gradeBand=t.dataset.grade||"all",c.playSfx("tap"),this.render();else if(s==="listen-cat")this.category=t.dataset.cat||"all",c.playSfx("tap"),this.render();else if(s==="listen-start")this.startRound();else if(s==="listen-setup")this.phase="ready",this.callbacks.onStateChange(0,0,!1),this.render();else if(s==="listen-home")this.callbacks.onExitHome();else if(s==="listen-speak")this.speakTarget(0,.88,t);else if(s==="listen-speak-slow")this.speakTarget(0,.65,t);else if(s==="listen-pick"){let a=t.dataset.wordId;if(a)if(this.answered){let i=this.choices.find(r=>r.id===a);i&&(i.id===this.getTargetWord()?.id||i.id===this.pickedWordId)&&c.speakWord(i.en,{triggerEl:t})}else this.handlePick(a,t)}else s==="listen-next"&&this.nextQuestion()})}};function Ae(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}var Ye=60,Ia=6,Da=4,Pt=10,Gs=10,Ht=3,ye={easy:{id:"easy",label:"やさしい",desc:"ゆっくり反応（約4〜6秒）",minSec:4.2,maxSec:6,charId:"char_2",accent:"#16A34A"},normal:{id:"normal",label:"ふつう",desc:"ちょうどいい速さ（約2.3〜3.6秒）",minSec:2.3,maxSec:3.6,charId:"char_5",accent:"#2563EB"},hard:{id:"hard",label:"つよい",desc:"スピード勝負！（約1.3〜2.2秒）",minSec:1.25,maxSec:2.15,charId:"char_4",accent:"#DC2626"}},Nt=[{id:"timeattack",icon:"⏱️",title:"タイムアタック",badge:"60びょう",desc:"60秒で何まいのカードが取れるか自己ベストに挑戦！",accent:"#EA580C",softBg:"#FFF1E6"},{id:"cpu",icon:"🤖",title:"CPUスピード対戦",badge:"全10もん",desc:"CPUと早押し勝負！やさしさ3段階からえらべるよ。",accent:"#2563EB",softBg:"#EFF6FF"},{id:"versus",icon:"🆚",title:"2人対戦",badge:"1P vs 2P",desc:"1台で友だちや家族とスピードバトル！対面モードつき。",accent:"#DB2777",softBg:"#FDF2F8"},{id:"survival",icon:"❤️",title:"サバイバル",badge:"3ライフ制",desc:"ミスするとライフ減少！スピード＆コンボ倍率で高得点！",accent:"#16A34A",softBg:"#F0FDF4"}],zs=["q","w","a","s"],Os=["i","o","k","l"],Xe=class{container=null;rule="timeattack";cpuDifficulty="normal";versusFaceToFace=!1;category="all";gradeBand="all";phase="ready";showJapaneseHint=!0;timeLeft=Ye;score=0;cardsTaken=0;wrongCount=0;combo=0;maxCombo=0;isNewBest=!1;boardWords=[];targetWord=null;feedbackText="";feedbackType="neutral";wrongCardId=null;correctCardId=null;nextDealTimer=0;roundIndex=1;cpuCards=0;cpuScore=0;cpuElapsed=0;cpuTargetDuration=3;cpuTakenCardId=null;playerLockTimer=0;p1Cards=0;p2Cards=0;p1Score=0;p2Score=0;p1Combo=0;p2Combo=0;p1LockTimer=0;p2LockTimer=0;p1WrongId=null;p2WrongId=null;roundWinner=null;roundElapsed=0;lives=Ht;cardTimeLimit=8;cardTimeLeft=8;survivalTimeoutCardId=null;callbacks;constructor(e){this.callbacks=e}configureBattle(e){this.rule=e.rule,e.cpuDifficulty&&(this.cpuDifficulty=e.cpuDifficulty),typeof e.versusFaceToFace=="boolean"&&(this.versusFaceToFace=e.versusFaceToFace),e.category&&(this.category=e.category),e.gradeBand&&(this.gradeBand=e.gradeBand),e.autoStart&&this.container?this.startRound():this.container&&this.render()}mount(e){this.container=e,this.phase="ready",this.resetRoundStats(),this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.container=null}onKeyDown(e){if(this.phase!=="playing"||this.rule!=="versus"||e.repeat)return;let t=e.key.toLowerCase();if(t===" "){e.preventDefault(),this.speakTarget(0);return}let s=zs.indexOf(t);if(s>=0&&this.boardWords[s]){e.preventDefault(),this.handleVersusTap(1,this.boardWords[s].id);return}let a=Os.indexOf(t);a>=0&&this.boardWords[a]&&(e.preventDefault(),this.handleVersusTap(2,this.boardWords[a].id))}resetRoundStats(){this.timeLeft=Ye,this.score=0,this.cardsTaken=0,this.wrongCount=0,this.combo=0,this.maxCombo=0,this.isNewBest=!1,this.wrongCardId=null,this.correctCardId=null,this.nextDealTimer=0,this.roundIndex=1,this.cpuCards=0,this.cpuScore=0,this.cpuElapsed=0,this.cpuTargetDuration=3,this.cpuTakenCardId=null,this.playerLockTimer=0,this.p1Cards=0,this.p2Cards=0,this.p1Score=0,this.p2Score=0,this.p1Combo=0,this.p2Combo=0,this.p1LockTimer=0,this.p2LockTimer=0,this.p1WrongId=null,this.p2WrongId=null,this.roundWinner=null,this.roundElapsed=0,this.lives=Ht,this.cardTimeLimit=8,this.cardTimeLeft=8,this.survivalTimeoutCardId=null}getSurvivalMultiplier(e){return e>=10?3:e>=8?2.5:e>=5?2:e>=3?1.5:1}getCpuCharacter(){let e=ye[this.cpuDifficulty];return Z.find(t=>t.id===e.charId)||Z[4]}tick(e){if(this.phase==="playing"){if(this.nextDealTimer>0){this.nextDealTimer-=e,this.nextDealTimer<=0&&(this.nextDealTimer=0,this.advanceAfterCard()),this.rule==="timeattack"&&this.tickTimeAttackClock(e);return}this.rule==="timeattack"?this.tickTimeAttackClock(e):this.rule==="cpu"?this.tickCpuBattle(e):this.rule==="versus"?this.tickVersusBattle(e):this.rule==="survival"&&this.tickSurvival(e)}}tickTimeAttackClock(e){let t=Math.ceil(this.timeLeft);this.timeLeft=Math.max(0,this.timeLeft-e);let s=Math.ceil(this.timeLeft);if(s!==t){let i=this.container?.querySelector(".karuta-timer-val");i&&(i.textContent=`${s}びょう`,i.classList.toggle("is-urgent",s<=10))}let a=this.container?.querySelector(".karuta-time-fill");a&&(a.style.width=`${this.timeLeft/Ye*100}%`),this.timeLeft<=0&&this.finishRound()}tickCpuBattle(e){this.playerLockTimer>0&&(this.playerLockTimer=Math.max(0,this.playerLockTimer-e),this.playerLockTimer===0&&(this.wrongCardId=null,this.render())),this.cpuElapsed+=e;let t=Math.min(1,this.cpuElapsed/Math.max(.2,this.cpuTargetDuration)),s=this.container?.querySelector(".karuta-cpu-fill");s&&(s.style.width=`${t*100}%`,s.classList.toggle("is-danger",t>=.78));let a=this.container?.querySelector(".karuta-cpu-status");if(a){let i=t>=.78?"ねらってる！！":t>=.42?"さがしているよ！":"きいているよ…";a.textContent!==i&&(a.textContent=i,a.classList.toggle("is-danger",t>=.78))}if(this.cpuElapsed>=this.cpuTargetDuration&&this.targetWord){this.cpuCards+=1,this.cpuScore+=100,this.combo=0,this.cpuTakenCardId=this.targetWord.id,this.wrongCardId=null,this.playerLockTimer=0;let i=this.getCpuCharacter();this.feedbackText=`${i.nameJa}（CPU）に取られちゃった！つぎは先にとろう！`,this.feedbackType="bad",B("karuta",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.nextDealTimer=.95,this.render()}}tickVersusBattle(e){this.roundElapsed+=e;let t=!1;this.p1LockTimer>0&&(this.p1LockTimer=Math.max(0,this.p1LockTimer-e),this.p1LockTimer===0&&(this.p1WrongId=null,t=!0)),this.p2LockTimer>0&&(this.p2LockTimer=Math.max(0,this.p2LockTimer-e),this.p2LockTimer===0&&(this.p2WrongId=null,t=!0)),t&&this.render()}tickSurvival(e){this.cardTimeLeft=Math.max(0,this.cardTimeLeft-e);let t=this.cardTimeLeft/Math.max(.5,this.cardTimeLimit)*100,s=this.container?.querySelector(".karuta-time-fill");s&&(s.style.width=`${t}%`,s.classList.toggle("is-urgent",this.cardTimeLeft<=2.2));let a=this.container?.querySelector(".karuta-timer-val");if(a){let i=`${this.cardTimeLeft.toFixed(1)}びょう`;a.textContent=i,a.classList.toggle("is-urgent",this.cardTimeLeft<=2.2)}this.cardTimeLeft<=0&&this.targetWord&&(this.lives-=1,this.combo=0,this.wrongCount+=1,this.survivalTimeoutCardId=this.targetWord.id,this.wrongCardId=null,this.feedbackText=this.lives>0?`時間ぎれ！こたえは「${this.targetWord.en}」（のこりライフ ${this.lives}）`:"時間ぎれ！ライフが0になったよ…",this.feedbackType="bad",B("karuta",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.lives<=0?this.finishRound():(this.nextDealTimer=.9,this.render()))}advanceAfterCard(){if(this.correctCardId=null,this.wrongCardId=null,this.cpuTakenCardId=null,this.p1WrongId=null,this.p2WrongId=null,this.p1LockTimer=0,this.p2LockTimer=0,this.playerLockTimer=0,this.roundWinner=null,this.survivalTimeoutCardId=null,this.rule==="cpu"&&this.roundIndex>=Pt){this.finishRound();return}if(this.rule==="versus"&&this.roundIndex>=Gs){this.finishRound();return}(this.rule==="cpu"||this.rule==="versus")&&(this.roundIndex+=1),this.dealBoard(),this.render(),this.speakTarget(80)}speakTarget(e=0,t){if(!this.targetWord)return;let s=t??this.container?.querySelector('[data-action="karuta-speak"]');c.speakWord(this.targetWord.en,{delayMs:e,triggerEl:s})}startRound(){w.dismiss(),k.clear(),this.phase="playing",this.resetRoundStats();let e=y("karuta");if(this.rule==="cpu"){let t=this.getCpuCharacter();this.feedbackText=`${t.nameJa}（CPU）より早くカードを取ろう！`}else this.rule==="versus"?this.feedbackText="1P と 2P、先に正しいカードをタップしたほうがポイント！":this.rule==="survival"?this.feedbackText="ライフ3つ！すばやく連続正解して倍率アップをねらおう！":this.feedbackText=e.greeting;this.feedbackType="neutral",this.dealBoard(),this.callbacks.onStateChange(0,0,!1),c.playSfx("tap"),this.render(),this.speakTarget(120)}dealBoard(){let e=this.rule==="versus"?Da:Ia,t=Q(this.category,this.gradeBand);if(t.length<e){let s=z(this.category).filter(a=>!t.some(i=>i.id===a.id));t=[...t,...jt(s).slice(0,e-t.length)]}if(t.length<e){let s=$.filter(a=>!t.some(i=>i.id===a.id));t=[...t,...jt(s).slice(0,e-t.length)]}if(this.boardWords=jt(t).slice(0,e),this.targetWord=this.boardWords[Math.floor(Math.random()*this.boardWords.length)],this.roundElapsed=0,this.rule==="cpu"){let s=ye[this.cpuDifficulty];this.cpuElapsed=0,this.cpuTargetDuration=s.minSec+Math.random()*(s.maxSec-s.minSec)}else this.rule==="survival"&&(this.cardTimeLimit=Math.max(3.5,8-this.cardsTaken*.25),this.cardTimeLeft=this.cardTimeLimit)}handleCardTap(e){if(this.phase!=="playing"||!this.targetWord||this.nextDealTimer>0||this.rule==="cpu"&&this.playerLockTimer>0)return;let t=y("karuta");if(e===this.targetWord.id){if(this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo),this.cardsTaken+=1,this.correctCardId=e,this.wrongCardId=null,this.rule==="survival"){let a=Math.max(0,Math.min(1,this.cardTimeLeft/Math.max(.5,this.cardTimeLimit))),i=Math.round(a*80),r=this.getSurvivalMultiplier(this.combo),n=Math.round((100+i)*r);this.score+=n,this.feedbackText=r>1?`ナイス！+${n}てん（ばいりつ ×${r.toFixed(1)}）`:i>=45?`超スピード！+${n}てん！`:`せいかい！+${n}てん！`}else if(this.rule==="cpu"){let a=Math.max(0,1-this.cpuElapsed/Math.max(.2,this.cpuTargetDuration)),i=Math.round(a*80),r=Math.min(50,(this.combo-1)*10),n=100+i+r;this.score+=n,this.feedbackText=a>=.55?`はやい！先取りゲット！+${n}てん！`:`やったね！CPUより先にゲット！+${n}てん！`}else{let a=Math.min(50,(this.combo-1)*10);this.score+=100+a,this.feedbackText=this.combo>=3?`${this.combo}コンボ！すごいスピード！`:t.cheerCorrect[this.cardsTaken%t.cheerCorrect.length]}this.feedbackType="good",P(this.targetWord.id),B("karuta",!0),c.playComboSfx(this.combo),this.callbacks.onStateChange(this.score,this.combo,!1),this.nextDealTimer=this.rule==="cpu"?.72:.48,this.render();let s=this.container?.querySelector(".karuta-card.is-correct");k.trigger(this.combo,s)}else{if(this.combo=0,this.wrongCount+=1,this.wrongCardId=e,this.feedbackType="bad",B("karuta",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.rule==="survival"){if(this.lives-=1,this.lives<=0){this.feedbackText="ミス！ライフが0になったよ…",this.finishRound();return}this.feedbackText=`おてつき！ライフ -1（のこり ${this.lives}）`}else this.rule==="cpu"?(this.playerLockTimer=.65,this.feedbackText="おてつき！ちょっとストップ！よく聴こう！"):this.feedbackText=t.cheerTryAgain[Math.floor(Math.random()*t.cheerTryAgain.length)];this.render()}}handleVersusTap(e,t){if(!(this.phase!=="playing"||!this.targetWord||this.nextDealTimer>0)&&!(e===1&&this.p1LockTimer>0)&&!(e===2&&this.p2LockTimer>0))if(t===this.targetWord.id){let s=Math.max(0,Math.round((1-Math.min(1,this.roundElapsed/5))*50));e===1?(this.p1Cards+=1,this.p1Combo+=1,this.p2Combo=0,this.p1Score+=100+s+Math.min(40,(this.p1Combo-1)*10),this.combo=this.p1Combo):(this.p2Cards+=1,this.p2Combo+=1,this.p1Combo=0,this.p2Score+=100+s+Math.min(40,(this.p2Combo-1)*10),this.combo=this.p2Combo),this.maxCombo=Math.max(this.maxCombo,this.combo),this.score=Math.max(this.p1Score,this.p2Score),this.roundWinner=e,this.correctCardId=t,this.p1WrongId=null,this.p2WrongId=null,this.p1LockTimer=0,this.p2LockTimer=0,this.feedbackText=`${e}P 先取りゲット！（${this.targetWord.en}）`,this.feedbackType="good",P(this.targetWord.id),B("karuta",!0),c.playComboSfx(this.combo),this.callbacks.onStateChange(this.score,this.combo,!1),this.nextDealTimer=.85,this.render();let a=this.container?.querySelector(`.karuta-vs-board.is-p${e} .karuta-card.is-correct`);k.trigger(this.combo,a)}else e===1?(this.p1Combo=0,this.p1WrongId=t,this.p1LockTimer=.9):(this.p2Combo=0,this.p2WrongId=t,this.p2LockTimer=.9),this.feedbackText=`${e}P おてつき！ちょっとストップ！`,this.feedbackType="bad",c.playSfx("wrong"),this.render()}finishRound(){c.stopSpeech(),k.clear(),this.phase="result";let e=S();if(this.rule==="timeattack"){(this.score>e.karutaBestScore||this.cardsTaken>e.karutaBestCards)&&(this.isNewBest=!0,F(a=>{a.karutaBestScore=Math.max(a.karutaBestScore,this.score),a.karutaBestCards=Math.max(a.karutaBestCards,this.cardsTaken)}));let s=this.cardsTaken>0&&this.wrongCount===0;K("karuta",s),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),s?w.show({badgeText:"★ PERFECT KARUTA ★",title:"パーフェクト！全問せいかい！",subtitle:`1回もまちがえずに ${this.cardsTaken}まい ゲットしたよ！`,stats:[{label:"とったカード",value:`${this.cardsTaken}まい`},{label:"スコア",value:`${this.score}てん`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()}):c.playSfx("clear");return}if(this.rule==="cpu"){let s=this.cardsTaken>this.cpuCards,a=this.cardsTaken===Pt&&this.wrongCount===0;if(s&&F(i=>{i.karutaCpuWins=(i.karutaCpuWins||0)+1}),K("karuta",a),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),s){let i=ye[this.cpuDifficulty];w.show({badgeText:a?"★ PERFECT VICTORY ★":"★ CPU BATTLE WIN ★",title:a?"かんぜんしょうり！すごい！":"あなたの勝ち！おめでとう！",subtitle:`CPU（${i.label}）に ${this.cardsTaken} 対 ${this.cpuCards} で勝ったよ！`,stats:[{label:"あなた",value:`${this.cardsTaken}まい`},{label:"CPU",value:`${this.cpuCards}まい`},{label:"スコア",value:`${this.score}てん`}],primaryLabel:"もういちど対戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()})}else c.playSfx("clear");return}if(this.rule==="versus"){if(K("karuta",!1),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),this.p1Cards!==this.p2Cards){let s=this.p1Cards>this.p2Cards?"1P":"2P";w.show({badgeText:"★ 2P SPEED BATTLE ★",title:`${s} のかち！おめでとう！`,subtitle:`1P ${this.p1Cards}まい 対 2P ${this.p2Cards}まい の白熱バトルだったね！`,stats:[{label:"1P カード",value:`${this.p1Cards}まい`},{label:"2P カード",value:`${this.p2Cards}まい`}],primaryLabel:"もういちど対戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()})}else c.playSfx("clear");return}(this.score>(e.karutaSurvivalBestScore||0)||this.cardsTaken>(e.karutaSurvivalBestCards||0))&&(this.isNewBest=!0,F(s=>{s.karutaSurvivalBestScore=Math.max(s.karutaSurvivalBestScore||0,this.score),s.karutaSurvivalBestCards=Math.max(s.karutaSurvivalBestCards||0,this.cardsTaken)}));let t=this.cardsTaken>=10;K("karuta",t&&this.wrongCount===0),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),t||this.isNewBest&&this.cardsTaken>=5?w.show({badgeText:"★ SURVIVAL MASTER ★",title:this.isNewBest?"サバイバル自己ベスト更新！":"サバイバル大記録！",subtitle:`${this.cardsTaken}まい連続チャレンジで ${this.score}てん を達成したよ！`,stats:[{label:"とったカード",value:`${this.cardsTaken}まい`},{label:"スコア",value:`${this.score}てん`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()}):c.playSfx("clear")}render(){this.container&&(this.phase==="ready"?this.renderSetup():this.phase==="playing"&&this.targetWord?this.rule==="versus"?this.renderVersusPlaying():this.renderSingleOrCpuPlaying():this.renderResult(),this.bindEvents())}renderSetup(){if(!this.container)return;let e=y("karuta"),t=S(),s=Nt.find(r=>r.id===this.rule)||Nt[0],a=`
      <span class="best-pill">タイムアタック：<strong>${t.karutaBestCards}まい</strong></span>
      <span class="best-pill is-cpu">CPU対戦：<strong>${t.karutaCpuWins||0}しょう</strong></span>
      <span class="best-pill is-survival">サバイバル：<strong>${t.karutaSurvivalBestScore||0}てん</strong></span>
    `,i=this.rule==="cpu"?"CPU対戦をスタート！":this.rule==="versus"?"2人対戦をスタート！":this.rule==="survival"?"サバイバルをスタート！":"タイムアタックをスタート！";this.container.innerHTML=`
      <section class="mode-view karuta-view">
        <div class="setup-card">
          <div class="setup-hero">
            <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
            <div class="setup-intro">
              <h2 class="setup-title">英語かるた</h2>
              <p class="setup-desc">${g(s.desc)}</p>
              <div class="best-pill-row">${a}</div>
            </div>
          </div>

          <div class="setup-section">
            <label class="setup-label">あそびかた（ルール）をえらぶ</label>
            <div class="karuta-rule-grid">
              ${Nt.map(r=>`
                  <button
                    type="button"
                    class="karuta-rule-card ${this.rule===r.id?"is-active":""}"
                    data-action="karuta-rule"
                    data-rule="${r.id}"
                    style="--rule-accent:${r.accent}; --rule-bg:${r.softBg}"
                  >
                    <div class="karuta-rule-top">
                      <span class="karuta-rule-icon" aria-hidden="true">${r.icon}</span>
                      <span class="karuta-rule-badge">${r.badge}</span>
                    </div>
                    <div class="karuta-rule-title">${r.title}</div>
                    <div class="karuta-rule-desc">${r.desc}</div>
                  </button>
                `).join("")}
            </div>
          </div>

          ${this.rule==="cpu"?`
            <div class="setup-section">
              <label class="setup-label">CPUのつよさをえらぶ</label>
              <div class="karuta-cpu-diff-grid">
                ${["easy","normal","hard"].map(r=>{let n=ye[r],l=Z.find(d=>d.id===n.charId)||Z[4];return`
                      <button
                        type="button"
                        class="karuta-diff-btn ${this.cpuDifficulty===r?"is-active":""}"
                        data-action="karuta-cpu-diff"
                        data-diff="${r}"
                        style="--diff-accent:${n.accent}"
                      >
                        <img class="karuta-diff-avatar" src="${l.image}" alt="${l.nameJa}" />
                        <div class="karuta-diff-info">
                          <strong>${n.label}（${l.nameJa}）</strong>
                          <span>${n.desc}</span>
                        </div>
                      </button>
                    `}).join("")}
              </div>
            </div>
          `:""}

          ${this.rule==="versus"?`
            <div class="setup-section setup-toggle-row">
              <label class="toggle-chip">
                <input type="checkbox" class="karuta-face-check" ${this.versusFaceToFace?"checked":""} />
                <span>たいめんモード（向かい合って遊ぶときに2P画面を逆さにする）</span>
              </label>
            </div>
          `:""}

          <div class="setup-section">
            <label class="setup-label">学年レベルをえらぶ</label>
            <div class="segmented-control">
              ${U.map(r=>`<button type="button" class="seg-btn ${this.gradeBand===r?"is-active":""}" data-action="karuta-grade" data-grade="${r}">${N[r]}</button>`).join("")}
            </div>
          </div>

          <div class="setup-section">
            <label class="setup-label">カテゴリをえらぶ</label>
            <div class="category-strip is-wrap">
              <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="karuta-cat" data-cat="all">すべて（おすすめ）</button>
              ${L.map(r=>`<button type="button" class="cat-chip ${this.category===r.id?"is-active":""}" data-action="karuta-cat" data-cat="${r.id}" style="--chip-color:${r.color}; --chip-bg:${r.softBg}">${r.labelJa}</button>`).join("")}
            </div>
          </div>

          <div class="setup-section setup-toggle-row">
            <label class="toggle-chip">
              <input type="checkbox" class="karuta-hint-check" ${this.showJapaneseHint?"checked":""} />
              <span>日本語ヒントを表示する</span>
            </label>
          </div>

          <div class="setup-actions">
            <button type="button" class="btn-primary btn-lg" data-action="karuta-start">${i}</button>
          </div>
        </div>
      </section>
    `}renderSingleOrCpuPlaying(){if(!this.container||!this.targetWord)return;let e=y("karuta"),t="",s="";if(this.rule==="timeattack"){let a=Math.ceil(this.timeLeft);t=`
        <div class="game-hud-bar">
          <div class="hud-stat">
            <span class="hud-label">のこり時間</span>
            <strong class="hud-val karuta-timer-val ${a<=10?"is-urgent":""}">${a}びょう</strong>
          </div>
          <div class="hud-stat">
            <span class="hud-label">とった枚数</span>
            <strong class="hud-val">${this.cardsTaken}まい</strong>
          </div>
          <div class="hud-stat">
            <span class="hud-label">スコア</span>
            <strong class="hud-val">${this.score}</strong>
          </div>
          <div class="hud-stat hud-stat-combo">
            <span class="hud-label">コンボ</span>
            <div class="hud-combo-row">
              <strong class="hud-val is-combo">${this.combo}</strong>
              ${J(this.combo)}
            </div>
          </div>
        </div>
      `,s=`
        <div class="karuta-time-track">
          <div class="karuta-time-fill" style="width:${this.timeLeft/Ye*100}%"></div>
        </div>
      `}else if(this.rule==="cpu"){let a=ye[this.cpuDifficulty],i=this.getCpuCharacter(),r=Math.min(1,this.cpuElapsed/Math.max(.2,this.cpuTargetDuration));t=`
        <div class="karuta-cpu-hud">
          <div class="karuta-cpu-side is-player">
            <span class="karuta-side-tag">あなた</span>
            <strong class="karuta-side-score">${this.cardsTaken}<small>まい</small></strong>
          </div>
          <div class="karuta-cpu-center">
            <span class="karuta-round-pill">第 ${this.roundIndex} / ${Pt} もん</span>
            <div class="karuta-cpu-meter-wrap">
              <div class="karuta-cpu-meter-label">
                <span>CPU反応</span>
                <strong class="karuta-cpu-status ${r>=.78?"is-danger":""}">${r>=.78?"ねらってる！！":r>=.42?"さがしているよ！":"きいているよ…"}</strong>
              </div>
              <div class="karuta-cpu-track">
                <div class="karuta-cpu-fill ${r>=.78?"is-danger":""}" style="width:${r*100}%"></div>
              </div>
            </div>
          </div>
          <div class="karuta-cpu-side is-cpu" style="--diff-accent:${a.accent}">
            <img class="karuta-cpu-mini-avatar" src="${i.image}" alt="${i.nameJa}" />
            <div>
              <span class="karuta-side-tag">CPU（${a.label}）</span>
              <strong class="karuta-side-score">${this.cpuCards}<small>まい</small></strong>
            </div>
          </div>
        </div>
      `}else if(this.rule==="survival"){let a=this.getSurvivalMultiplier(this.combo),i=Array.from({length:Ht}).map((n,l)=>`<span class="karuta-heart ${l<this.lives?"is-full":"is-lost"}" aria-hidden="true">${l<this.lives?"♥":"♡"}</span>`).join(""),r=this.cardTimeLeft/Math.max(.5,this.cardTimeLimit)*100;t=`
        <div class="game-hud-bar">
          <div class="hud-stat">
            <span class="hud-label">ライフ</span>
            <div class="karuta-hearts-row" aria-label="のこりライフ ${this.lives}">${i}</div>
          </div>
          <div class="hud-stat">
            <span class="hud-label">のこり時間</span>
            <strong class="hud-val karuta-timer-val ${this.cardTimeLeft<=2.2?"is-urgent":""}">${this.cardTimeLeft.toFixed(1)}びょう</strong>
          </div>
          <div class="hud-stat">
            <span class="hud-label">スコア</span>
            <strong class="hud-val">${this.score}</strong>
          </div>
          <div class="hud-stat hud-stat-combo">
            <span class="hud-label">コンボ / ばいりつ</span>
            <div class="hud-combo-row">
              <strong class="hud-val is-combo">${this.combo}</strong>
              <span class="karuta-mult-pill ${a>1?"is-boost":""}">×${a.toFixed(1)}</span>
              ${J(this.combo)}
            </div>
          </div>
        </div>
      `,s=`
        <div class="karuta-time-track">
          <div class="karuta-time-fill ${this.cardTimeLeft<=2.2?"is-urgent":""}" style="width:${r}%"></div>
        </div>
      `}this.container.innerHTML=`
      <section class="mode-view karuta-view is-playing">
        ${t}
        ${s}

        <div class="karuta-prompt-bar">
          <img class="prompt-char" src="${e.image}" alt="${e.nameJa}" />
          <div class="karuta-prompt-main">
            <div class="karuta-prompt-top">
              <button type="button" class="btn-speak-large" data-action="karuta-speak">
                ${I}
                <span>もう一度聴く</span>
              </button>
              ${this.showJapaneseHint?`<div class="karuta-ja-clue">ヒント：<strong>${g(this.targetWord.ja)}</strong></div>`:'<div class="karuta-ja-clue is-audio-only">音をよく聴いてカードを選ぼう！</div>'}
              <button type="button" class="btn-ghost btn-sm karuta-quit-btn" data-action="karuta-setup">ルール選択へ</button>
            </div>
            <div class="karuta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
          </div>
        </div>

        <div class="karuta-board ${this.playerLockTimer>0?"is-locked":""}">
          ${this.boardWords.map(a=>{let i=this.correctCardId===a.id,r=this.cpuTakenCardId===a.id,n=this.survivalTimeoutCardId===a.id,l=this.wrongCardId===a.id,d=i?"is-correct":r?"is-cpu-taken":n?"is-timeout-reveal":l?"is-wrong":"",u=i?'<span class="karuta-grab-badge is-player">GET!</span>':r?'<span class="karuta-grab-badge is-cpu">CPU GET!</span>':n?'<span class="karuta-grab-badge is-cpu">こたえ</span>':"";return`
                <button type="button" class="karuta-card ${d}" data-action="karuta-pick" data-word-id="${a.id}">
                  ${u}
                  <div class="karuta-card-art">${j(a.illustrationKey,a)}</div>
                  <div class="karuta-card-word">${g(a.en)}</div>
                  <div class="karuta-card-fourline">
                    ${q({word:a.en,mode:"answer",compact:!0})}
                  </div>
                </button>
              `}).join("")}
        </div>
      </section>
    `}renderVersusPlaying(){if(!this.container||!this.targetWord)return;let e=t=>{let s=t===1?zs:Os,a=t===1?this.p1LockTimer>0:this.p2LockTimer>0,i=t===1?this.p1WrongId:this.p2WrongId,r=t===1?this.p1Cards:this.p2Cards,n=t===1?this.p1Combo:this.p2Combo,l=t===2&&this.versusFaceToFace;return`
        <div class="karuta-vs-panel is-p${t} ${l?"is-flipped":""}">
          <div class="karuta-vs-panel-head">
            <span class="karuta-vs-tag is-p${t}">${t}P</span>
            <strong class="karuta-vs-count">${r}まい</strong>
            ${n>=2?`<span class="karuta-vs-combo">${n}コンボ</span>`:""}
            ${a?'<span class="karuta-vs-lock-pill">おてつき！</span>':""}
          </div>
          <div class="karuta-vs-board is-p${t} ${a?"is-locked":""}">
            ${this.boardWords.map((d,u)=>{let h=this.correctCardId===d.id&&this.roundWinner===t,p=this.correctCardId===d.id&&this.roundWinner!==null&&this.roundWinner!==t,m=i===d.id,b=h?"is-correct":p?"is-other-taken":m?"is-wrong":"",x=h?`<span class="karuta-grab-badge is-p${t}">${t}P GET!</span>`:"";return`
                  <button
                    type="button"
                    class="karuta-card karuta-vs-card ${b}"
                    data-action="karuta-vs-pick"
                    data-player="${t}"
                    data-word-id="${d.id}"
                  >
                    ${x}
                    <span class="karuta-keycap" aria-hidden="true">${s[u].toUpperCase()}</span>
                    <div class="karuta-card-art">${j(d.illustrationKey,d)}</div>
                    <div class="karuta-card-word">${g(d.en)}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      `};this.container.innerHTML=`
      <section class="mode-view karuta-view is-playing is-versus">
        <div class="karuta-vs-topbar">
          <div class="karuta-vs-score-strip">
            <div class="karuta-vs-pill is-p1">
              <span>1P</span>
              <strong>${this.p1Cards}</strong>
            </div>
            <span class="karuta-round-pill">第 ${this.roundIndex} / ${Gs} もん</span>
            <div class="karuta-vs-pill is-p2">
              <span>2P</span>
              <strong>${this.p2Cards}</strong>
            </div>
          </div>

          <div class="karuta-vs-prompt-row">
            <button type="button" class="btn-speak-large" data-action="karuta-speak">
              ${I}
              <span>もう一度聴く</span>
            </button>
            ${this.showJapaneseHint?`<div class="karuta-ja-clue">ヒント：<strong>${g(this.targetWord.ja)}</strong></div>`:'<div class="karuta-ja-clue is-audio-only">音をよく聴いて早押し！</div>'}
            <button type="button" class="btn-ghost btn-sm karuta-quit-btn" data-action="karuta-setup">ルール選択へ</button>
          </div>
          <div class="karuta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
        </div>

        <div class="karuta-vs-arena ${this.versusFaceToFace?"is-face-to-face":""}">
          ${e(2)}
          ${e(1)}
        </div>
      </section>
    `}renderResult(){if(!this.container)return;let e=y("karuta"),t=S(),s="",a="おつかれさま！",i="",r=e.image,n=e.nameJa;if(this.rule==="timeattack")this.cardsTaken>0&&this.wrongCount===0&&(s+='<div class="perfect-ribbon">★ パーフェクト！ノーミス達成 ★</div>'),this.isNewBest&&(s+='<div class="new-best-ribbon">NEW RECORD! 自己ベストこうしん！</div>'),a="タイムアップ！おつかれさま！",i=`
        <div class="result-stat-box"><span>とったカード</span><strong>${this.cardsTaken} まい</strong></div>
        <div class="result-stat-box"><span>スコア</span><strong>${this.score} てん</strong></div>
        <div class="result-stat-box"><span>最大コンボ</span><strong>${this.maxCombo} れんぞく</strong></div>
        <div class="result-stat-box"><span>自己ベスト</span><strong>${t.karutaBestCards} まい</strong></div>
      `;else if(this.rule==="cpu"){let l=ye[this.cpuDifficulty],d=this.getCpuCharacter(),u=this.cardsTaken>this.cpuCards,h=this.cardsTaken===this.cpuCards;u?(s=`<div class="perfect-ribbon">🏆 あなたの勝ち！（通算 ${t.karutaCpuWins||0}しょう）</div>`,a=`CPU（${l.label}）に勝ったよ！`):h?(s='<div class="new-best-ribbon">🤝 ひきわけ！いい勝負だったね！</div>',a=`CPU（${l.label}）とひきわけ！`):(a=`CPU（${l.label}）の勝ち…もう一回！`,r=d.image,n=d.nameJa),i=`
        <div class="result-stat-box"><span>あなた</span><strong>${this.cardsTaken} まい</strong></div>
        <div class="result-stat-box"><span>CPU（${l.label}）</span><strong>${this.cpuCards} まい</strong></div>
        <div class="result-stat-box"><span>スコア</span><strong>${this.score} てん</strong></div>
        <div class="result-stat-box"><span>最大コンボ</span><strong>${this.maxCombo} れんぞく</strong></div>
      `}else this.rule==="versus"?(this.p1Cards>this.p2Cards?(s='<div class="perfect-ribbon">🏆 1P のかち！おめでとう！</div>',a="1P しょうり！"):this.p2Cards>this.p1Cards?(s='<div class="perfect-ribbon">🏆 2P のかち！おめでとう！</div>',a="2P しょうり！"):(s='<div class="new-best-ribbon">🤝 ひきわけ！接戦だったね！</div>',a="ひきわけ！もういちど勝負！"),i=`
        <div class="result-stat-box"><span>1P カード</span><strong>${this.p1Cards} まい</strong></div>
        <div class="result-stat-box"><span>1P スコア</span><strong>${this.p1Score} てん</strong></div>
        <div class="result-stat-box"><span>2P カード</span><strong>${this.p2Cards} まい</strong></div>
        <div class="result-stat-box"><span>2P スコア</span><strong>${this.p2Score} てん</strong></div>
      `):(this.isNewBest&&(s+='<div class="new-best-ribbon">NEW RECORD! サバイバル自己ベスト！</div>'),a="サバイバル終了！よくがんばったね！",i=`
        <div class="result-stat-box"><span>とったカード</span><strong>${this.cardsTaken} まい</strong></div>
        <div class="result-stat-box"><span>スコア</span><strong>${this.score} てん</strong></div>
        <div class="result-stat-box"><span>最大コンボ</span><strong>${this.maxCombo} れんぞく</strong></div>
        <div class="result-stat-box"><span>サバイバル最高</span><strong>${t.karutaSurvivalBestScore||0} てん</strong></div>
      `);this.container.innerHTML=`
      <section class="mode-view karuta-view">
        <div class="result-card">
          ${s}
          <img class="result-char" src="${r}" alt="${n}" />
          <h2 class="result-title">${a}</h2>
          <div class="result-stats-grid">${i}</div>
          <div class="result-actions">
            <button type="button" class="btn-primary btn-lg" data-action="karuta-start">もういちど挑戦</button>
            <button type="button" class="btn-secondary" data-action="karuta-setup">ルール・設定をかえる</button>
            <button type="button" class="btn-ghost" data-action="karuta-home">ホームへ</button>
          </div>
        </div>
      </section>
    `}bindEvents(){if(!this.container)return;let e=this.container.querySelector(".karuta-hint-check");e&&e.addEventListener("change",()=>{this.showJapaneseHint=e.checked,c.playSfx("tap")});let t=this.container.querySelector(".karuta-face-check");t&&t.addEventListener("change",()=>{this.versusFaceToFace=t.checked,c.playSfx("tap")}),this.container.onclick=s=>{let i=s.target?.closest("[data-action]");if(!i)return;let r=i.dataset.action;if(r==="karuta-rule"){let n=i.dataset.rule;n&&n!==this.rule&&(this.rule=n,c.playSfx("tap"),this.render())}else if(r==="karuta-cpu-diff"){let n=i.dataset.diff;n&&n!==this.cpuDifficulty&&(this.cpuDifficulty=n,c.playSfx("tap"),this.render())}else if(r==="karuta-grade")this.gradeBand=i.dataset.grade||"all",c.playSfx("tap"),this.render();else if(r==="karuta-cat")this.category=i.dataset.cat||"all",c.playSfx("tap"),this.render();else if(r==="karuta-start")this.startRound();else if(r==="karuta-setup")c.stopSpeech(),w.dismiss(),k.clear(),this.phase="ready",this.callbacks.onStateChange(0,0,!1),this.render();else if(r==="karuta-home")this.callbacks.onExitHome();else if(r==="karuta-speak")this.speakTarget(0,i);else if(r==="karuta-pick"){let n=i.dataset.wordId;n&&this.handleCardTap(n)}else if(r==="karuta-vs-pick"){let n=i.dataset.wordId,l=i.dataset.player==="2"?2:1;n&&this.handleVersusTap(l,n)}}}};function jt(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}var ke=60,Ie=4,et=class{container=null;category="all";gradeBand="all";phase="ready";timeLeft=ke;questionElapsed=0;nextQuestionTimer=0;score=0;correctCount=0;wrongCount=0;combo=0;maxCombo=0;lastGainText="";wordDeck=[];deckIndex=0;targetWord=null;choices=[];answered=!1;pickedWordId=null;feedbackText="";feedbackType="neutral";lastRecordId=null;lastRank=null;lastIsNewBest=!1;callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.timeLeft=ke,this.score=0,this.correctCount=0,this.wrongCount=0,this.combo=0,this.maxCombo=0,this.lastRecordId=null,this.lastRank=null,this.lastIsNewBest=!1,this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.container=null}tick(e){if(this.phase!=="playing")return;this.questionElapsed+=e,this.nextQuestionTimer>0&&(this.nextQuestionTimer-=e,this.nextQuestionTimer<=0&&(this.nextQuestionTimer=0,this.dealNextQuestion(),this.render(),this.speakTarget(60)));let t=Math.ceil(this.timeLeft);this.timeLeft=Math.max(0,this.timeLeft-e);let s=Math.ceil(this.timeLeft),a=this.container?.querySelector(".ta-time-fill");if(a&&(a.style.width=`${this.timeLeft/ke*100}%`,a.classList.toggle("is-urgent",s<=10)),s!==t){let i=this.container?.querySelector(".ta-timer-val");i&&(i.textContent=`${s}びょう`,i.classList.toggle("is-urgent",s<=10))}this.timeLeft<=0&&this.finishRound()}onKeyDown(e){if(this.phase==="playing")if(!this.answered&&e.key>="1"&&e.key<="4"){let t=Number(e.key)-1,s=this.choices[t];if(s){e.preventDefault();let a=this.container?.querySelector(`[data-action="ta-pick"][data-word-id="${s.id}"]`);this.handlePick(s.id,a)}}else e.key.toLowerCase()==="r"&&(e.preventDefault(),this.speakTarget(0))}getFilteredPool(){let e=z(this.category);return this.gradeBand==="all"?[...e]:e.filter(t=>se(t.grade)===this.gradeBand)}buildDeck(){let e=this.getFilteredPool();if(e.length<Ie){let t=z(this.category).filter(s=>!e.some(a=>a.id===s.id));e=[...e,...De(t)]}if(e.length<Ie){let t=$.filter(s=>!e.some(a=>a.id===s.id));e=[...e,...De(t)]}return De(e)}speakTarget(e=0,t){if(!this.targetWord)return;let s=t??this.container?.querySelector('[data-action="ta-speak"]');c.speakWord(this.targetWord.en,{delayMs:e,rate:.92,triggerEl:s})}startRound(){w.dismiss(),k.clear(),this.phase="playing",this.timeLeft=ke,this.questionElapsed=0,this.nextQuestionTimer=0,this.score=0,this.correctCount=0,this.wrongCount=0,this.combo=0,this.maxCombo=0,this.lastGainText="",this.lastRecordId=null,this.lastRank=null,this.lastIsNewBest=!1,this.wordDeck=this.buildDeck(),this.deckIndex=0,this.dealNextQuestion();let e=y("timeattack");this.feedbackText=e.greeting,this.feedbackType="neutral",this.callbacks.onStateChange(0,0,!1),c.playSfx("tap"),this.render(),this.speakTarget(120)}dealNextQuestion(){if(this.deckIndex>=this.wordDeck.length){let r=this.targetWord?.id;this.wordDeck=this.buildDeck(),this.deckIndex=0,this.wordDeck.length>1&&this.wordDeck[0].id===r&&([this.wordDeck[0],this.wordDeck[1]]=[this.wordDeck[1],this.wordDeck[0]])}let e=this.wordDeck[this.deckIndex++];this.targetWord=e,this.answered=!1,this.pickedWordId=null,this.questionElapsed=0,this.lastGainText="";let t=[],s=new Set([e.id]),a=new Set([e.en.toLowerCase()]),i=r=>{for(let n of De(r)){if(t.length>=Ie-1)break;let l=n.en.toLowerCase();!s.has(n.id)&&!a.has(l)&&(s.add(n.id),a.add(l),t.push(n))}};i(this.getFilteredPool()),t.length<Ie-1&&i(z(e.category)),t.length<Ie-1&&i($),this.choices=De([e,...t])}handlePick(e,t){if(this.phase!=="playing"||!this.targetWord||this.answered)return;this.answered=!0,this.pickedWordId=e;let s=y("timeattack");if(e===this.targetWord.id){this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo),this.correctCount+=1;let a=Math.min(100,(this.combo-1)*15),i=this.questionElapsed<=2.2?20:0,r=100+a+i;this.score+=r,this.lastGainText=i>0?`+${r}てん（スピード！）`:`+${r}てん`,this.feedbackText=this.combo>=3?`${this.combo}コンボ！${this.lastGainText}`:`${s.cheerCorrect[this.correctCount%s.cheerCorrect.length]} ${this.lastGainText}`,this.feedbackType="good",P(this.targetWord.id),B("timeattack",!0),c.playComboSfx(this.combo),this.callbacks.onStateChange(this.score,this.combo,!1),this.nextQuestionTimer=.36,this.render();let n=this.container?.querySelector(".ta-choice-card.is-correct")??t;k.trigger(this.combo,n)}else this.combo=0,this.wrongCount+=1,this.lastGainText="",this.feedbackText=`おしい！せいかいは「${this.targetWord.en}」だよ！`,this.feedbackType="bad",B("timeattack",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.nextQuestionTimer=.62,this.render()}finishRound(){c.stopSpeech(),k.clear(),this.phase="result";let e=this.correctCount+this.wrongCount,t=e>0?Math.round(this.correctCount/e*100):0,s=this.correctCount>0&&this.wrongCount===0;K("timeattack",s);let a=this.category==="all"?"すべて":le[this.category]?.labelJa||"すべて",i=N[this.gradeBand],r=$s({score:this.score,correctCount:this.correctCount,maxCombo:this.maxCombo,accuracy:t,categoryLabel:a,gradeLabel:i});this.lastRecordId=r.rank!==null?r.record.id:null,this.lastRank=r.rank,this.lastIsNewBest=r.isNewBest,this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),this.score>0&&(r.isNewBest||r.rank===1)?w.show({badgeText:"★ NEW #1 HIGH SCORE ★",title:"新記録！ランキング 1位！",subtitle:`60びょうで ${this.correctCount}もん せいかい！堂々のトップスコアだよ！`,stats:[{label:"スコア",value:`${this.score.toLocaleString()}てん`},{label:"せいかい数",value:`${this.correctCount}もん`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"ランキングをみる",onPrimary:()=>this.startRound()}):this.score>0&&r.rank!==null?w.show({badgeText:"★ TOP 10 RANK IN! ★",title:`ランキング 第${r.rank}位 に入賞！`,subtitle:`60びょうで ${this.correctCount}もん せいかい！自己ベスト更新をめざそう！`,stats:[{label:"順位",value:`第${r.rank}位`},{label:"スコア",value:`${this.score.toLocaleString()}てん`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"ランキングをみる",onPrimary:()=>this.startRound()}):c.playSfx("clear")}render(){if(!this.container)return;let e=y("timeattack"),t=S(),s=ze();if(this.phase==="ready"){let a=["all","3-4","5-6"];this.container.innerHTML=`
        <section class="mode-view ta-view">
          <div class="setup-card ta-setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">タイムアタック</h2>
                <p class="setup-desc">制限時間 <strong>${ke}びょう</strong>！イラストと日本語ヒント・発音を見て、4つの英単語カードから正しい答えをテンポよく選ぼう！</p>
                <div class="best-pill-row">
                  <span class="best-pill">🏆 ハイスコア：<strong>${t.timeAttackBestScore.toLocaleString()}てん</strong></span>
                  <span class="best-pill">ランキング記録：<strong>${s.length}件</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${a.map(i=>`<button type="button" class="seg-btn ${this.gradeBand===i?"is-active":""}" data-action="ta-grade" data-grade="${i}">${N[i]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="ta-cat" data-cat="all">すべて（おすすめ）</button>
                ${L.map(i=>`<button type="button" class="cat-chip ${this.category===i.id?"is-active":""}" data-action="ta-cat" data-cat="${i.id}" style="--chip-color:${i.color}; --chip-bg:${i.softBg}">${i.labelJa}</button>`).join("")}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-accent btn-lg" data-action="ta-start">60秒タイムアタックをスタート！</button>
            </div>
          </div>

          <div class="ta-setup-ranking-wrap">
            ${qe({records:s,title:"タイムアタック ハイスコアランキング（TOP 10）"})}
          </div>
        </section>
      `}else if(this.phase==="playing"&&this.targetWord){let a=Math.ceil(this.timeLeft),i=this.targetWord,r=le[i.category];this.container.innerHTML=`
        <section class="mode-view ta-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">のこり時間</span>
              <strong class="hud-val ta-timer-val ${a<=10?"is-urgent":""}">${a}びょう</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">せいかい</span>
              <strong class="hud-val">${this.correctCount}もん</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">スコア</span>
              <strong class="hud-val">${this.score.toLocaleString()}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${J(this.combo)}
              </div>
            </div>
          </div>

          <div class="ta-time-track">
            <div class="ta-time-fill ${a<=10?"is-urgent":""}" style="width:${this.timeLeft/ke*100}%"></div>
          </div>

          <div class="ta-play-stage">
            <div class="ta-prompt-card" style="--cat-color:${r.color}; --cat-bg:${r.softBg}">
              <div class="ta-prompt-art">
                ${j(i.illustrationKey,i)}
              </div>
              <div class="ta-prompt-info">
                <div class="ta-prompt-badges">
                  <span class="ta-cat-badge">${r.labelJa}</span>
                  <span class="ta-grade-badge">${N[se(i.grade)]}</span>
                </div>
                <div class="ta-prompt-ja">${g(i.ja)}</div>
                <div class="ta-prompt-actions">
                  <button type="button" class="btn-speak-large ta-speak-btn" data-action="ta-speak">
                    ${I}
                    <span>発音を聴く</span>
                  </button>
                </div>
                <div class="karuta-feedback ta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
              </div>
            </div>

            <div class="ta-choices-grid">
              ${this.choices.map((n,l)=>{let d="";return this.answered&&(n.id===i.id?d="is-correct":n.id===this.pickedWordId?d="is-wrong":d="is-dimmed"),`
                    <button
                      type="button"
                      class="ta-choice-card ${d}"
                      data-action="ta-pick"
                      data-word-id="${n.id}"
                      ${this.answered?'aria-disabled="true"':""}
                    >
                      <div class="ta-choice-head">
                        <span class="ta-choice-num">${l+1}</span>
                        <span class="ta-choice-word">${g(n.en)}</span>
                      </div>
                      <div class="ta-choice-fourline">
                        ${q({word:n.en,mode:"answer",compact:!0})}
                      </div>
                    </button>
                  `}).join("")}
            </div>
          </div>
        </section>
      `}else{let a=this.correctCount+this.wrongCount,i=a>0?Math.round(this.correctCount/a*100):0;this.container.innerHTML=`
        <section class="mode-view ta-view">
          <div class="result-card ta-result-card">
            ${this.lastIsNewBest||this.lastRank===1&&this.score>0?'<div class="perfect-ribbon">🏆 NEW #1 RECORD! ランキング1位！ 🏆</div>':this.lastRank!==null?`<div class="new-best-ribbon">🎉 ランキング 第${this.lastRank}位 にランクイン！</div>`:""}
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">タイムアップ！おつかれさま！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>スコア</span>
                <strong>${this.score.toLocaleString()} てん</strong>
              </div>
              <div class="result-stat-box">
                <span>せいかい数</span>
                <strong>${this.correctCount} もん</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
              <div class="result-stat-box">
                <span>正答率</span>
                <strong>${i}%</strong>
              </div>
            </div>

            <div class="ta-result-ranking">
              ${qe({records:s,highlightId:this.lastRecordId,title:"ハイスコアランキング（TOP 10）"})}
            </div>

            <div class="result-actions">
              <button type="button" class="btn-accent btn-lg" data-action="ta-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="ta-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="ta-home">ホームへ</button>
            </div>
          </div>
        </section>
      `}this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target?.closest("[data-action]");if(!t)return;let s=t.dataset.action;if(s==="ta-grade")this.gradeBand=t.dataset.grade||"all",c.playSfx("tap"),this.render();else if(s==="ta-cat")this.category=t.dataset.cat||"all",c.playSfx("tap"),this.render();else if(s==="ta-start")this.startRound();else if(s==="ta-setup")this.phase="ready",this.callbacks.onStateChange(0,0,!1),this.render();else if(s==="ta-home")this.callbacks.onExitHome();else if(s==="ta-speak")this.speakTarget(0,t);else if(s==="ta-pick"){let a=t.dataset.wordId;a&&this.handlePick(a,t)}})}};function De(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}var at=class{container=null;category="all";gradeBand="all";pairCount=6;phase="ready";cards=[];openUids=[];lockTimer=0;pendingMismatch=!1;turns=0;mistakeCount=0;matchedPairs=0;combo=0;maxCombo=0;elapsedSec=0;lastMatchedWord=null;feedbackText="";isNewBest=!1;callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.combo=0,this.maxCombo=0,this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.container=null}tick(e){if(this.phase!=="playing")return;let t=Math.floor(this.elapsedSec);this.elapsedSec+=e;let s=Math.floor(this.elapsedSec);if(s!==t){let a=this.container?.querySelector(".memory-time-val");a&&(a.textContent=tt(s))}this.lockTimer>0&&(this.lockTimer-=e,this.lockTimer<=0&&this.pendingMismatch&&(this.pendingMismatch=!1,this.cards.forEach(a=>{a.matched||(a.flipped=!1)}),this.openUids=[],this.render()))}startGame(){w.dismiss(),k.clear();let e=Q(this.category,this.gradeBand);if(e.length<this.pairCount){let a=z(this.category).filter(i=>!e.some(r=>r.id===i.id));e=[...e,...st(a).slice(0,this.pairCount-e.length)]}if(e.length<this.pairCount){let a=$.filter(i=>!e.some(r=>r.id===i.id));e=[...e,...st(a).slice(0,this.pairCount-e.length)]}let t=st(e).slice(0,this.pairCount),s=[];t.forEach(a=>{s.push({uid:`${a.id}_en`,word:a,kind:"en",flipped:!1,matched:!1}),s.push({uid:`${a.id}_ja`,word:a,kind:"ja",flipped:!1,matched:!1})}),this.cards=st(s),this.openUids=[],this.lockTimer=0,this.pendingMismatch=!1,this.turns=0,this.mistakeCount=0,this.matchedPairs=0,this.combo=0,this.maxCombo=0,this.elapsedSec=0,this.lastMatchedWord=null,this.isNewBest=!1,this.feedbackText=y("memory").greeting,this.phase="playing",this.callbacks.onStateChange(0,0,!1),c.playSfx("tap"),this.render()}flipCard(e){if(this.phase!=="playing"||this.lockTimer>0)return;let t=this.cards.find(i=>i.uid===e);if(!t||t.flipped||t.matched)return;t.flipped=!0,this.openUids.push(e),c.playSfx("flip");let s=null,a=null;if(this.openUids.length===2){this.turns+=1;let[i,r]=this.openUids.map(l=>this.cards.find(d=>d.uid===l)),n=y("memory");if(i.word.id===r.word.id&&i.kind!==r.kind){i.matched=!0,r.matched=!0,this.matchedPairs+=1,this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo),this.lastMatchedWord=i.word,this.openUids=[],this.feedbackText=this.combo>=2?`${this.combo}コンボ！${n.cheerCorrect[this.matchedPairs%n.cheerCorrect.length]}`:n.cheerCorrect[this.matchedPairs%n.cheerCorrect.length],P(i.word.id),B("memory",!0),c.playComboSfx(this.combo),s=i.word,a=e;let l=this.matchedPairs*150+Math.max(0,this.combo-1)*20;if(this.callbacks.onStateChange(l,this.combo,!1),this.matchedPairs>=this.pairCount){this.finishGame(i.word);return}}else this.combo=0,this.mistakeCount+=1,this.pendingMismatch=!0,this.lockTimer=.85,this.feedbackText=n.cheerTryAgain[this.turns%n.cheerTryAgain.length],B("memory",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.matchedPairs*150,0,!1)}if(this.render(),a&&this.combo>=2){let i=this.container?.querySelector(`[data-uid="${a}"]`);k.trigger(this.combo,i)}if(s){let i=this.container?.querySelector('[data-action="mem-speak"]');c.speakWord(s.en,{delayMs:280,triggerEl:i})}}finishGame(e){k.clear(),this.phase="result";let t=S(),s=this.pairCount===4?"memoryBestTurns4":"memoryBestTurns6",a=t[s];(a===null||this.turns<a)&&(this.isNewBest=!0,F(n=>{n[s]=this.turns}));let i=this.mistakeCount===0;K("memory",i);let r=Math.max(200,this.pairCount*200-Math.max(0,this.turns-this.pairCount)*20);this.callbacks.onStateChange(r,this.combo,!0),this.render(),w.show({badgeText:i?"★ PERFECT MEMORY ★":"★ ALL PAIRS CLEAR ★",title:i?"パーフェクト！全ペアせいかい！":"ぜんぶのペアを クリア！",subtitle:i?`1回もまちがえずに ${this.pairCount}ペア そろえたよ！`:`${this.turns}手で ぜんぶの英単語ペアを 見つけたよ！`,stats:[{label:"めくった回数",value:`${this.turns}手`},{label:"クリアタイム",value:tt(Math.floor(this.elapsedSec))},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど遊ぶ",secondaryLabel:"けっかをみる",onPrimary:()=>this.startGame()}),e&&c.speakWord(e.en,{delayMs:1150})}render(){if(!this.container)return;let e=y("memory"),t=S();this.phase==="ready"?this.container.innerHTML=`
        <section class="mode-view memory-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">神経衰弱（ペアさがし）</h2>
                <p class="setup-desc"><strong>英単語＋イラスト</strong> のカードと <strong>日本語訳</strong> のカードをペアにしよう！ペアがそろうと発音が再生されるよ。</p>
                <div class="best-pill-row">
                  <span class="best-pill">4ペア自己ベスト：<strong>${t.memoryBestTurns4?`${t.memoryBestTurns4}手`:"まだなし"}</strong></span>
                  <span class="best-pill">6ペア自己ベスト：<strong>${t.memoryBestTurns6?`${t.memoryBestTurns6}手`:"まだなし"}</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カードのかず</label>
              <div class="segmented-control">
                <button type="button" class="seg-btn ${this.pairCount===4?"is-active":""}" data-action="mem-pairs" data-pairs="4">かんたん（4ペア / 8枚）</button>
                <button type="button" class="seg-btn ${this.pairCount===6?"is-active":""}" data-action="mem-pairs" data-pairs="6">ふつう（6ペア / 12枚）</button>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${U.map(s=>`<button type="button" class="seg-btn ${this.gradeBand===s?"is-active":""}" data-action="mem-grade" data-grade="${s}">${N[s]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="mem-cat" data-cat="all">すべて</button>
                ${L.map(s=>`<button type="button" class="cat-chip ${this.category===s.id?"is-active":""}" data-action="mem-cat" data-cat="${s.id}" style="--chip-color:${s.color}; --chip-bg:${s.softBg}">${s.labelJa}</button>`).join("")}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="mem-start">ゲームをスタート！</button>
            </div>
          </div>
        </section>
      `:this.phase==="playing"?this.container.innerHTML=`
        <section class="mode-view memory-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">ペア</span>
              <strong class="hud-val">${this.matchedPairs} / ${this.pairCount}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">めくった回数</span>
              <strong class="hud-val">${this.turns}手</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${J(this.combo)}
              </div>
            </div>
            <div class="hud-stat">
              <span class="hud-label">タイム</span>
              <strong class="hud-val memory-time-val">${tt(Math.floor(this.elapsedSec))}</strong>
            </div>
            <button type="button" class="btn-ghost btn-sm" data-action="mem-setup">やりなおす</button>
          </div>

          <div class="memory-banner">
            <img class="prompt-char" src="${e.image}" alt="${e.nameJa}" />
            <div class="memory-banner-body">
              <div class="memory-feedback">${g(this.feedbackText)}</div>
              ${this.lastMatchedWord?`<div class="memory-matched-pill">
                      <span class="matched-pair-label">${g(this.lastMatchedWord.en)} ＝ ${g(this.lastMatchedWord.ja)}</span>
                      <button type="button" class="vocab-speak-btn" data-action="mem-speak" aria-label="発音を聴く">${I}</button>
                    </div>`:""}
            </div>
            ${this.lastMatchedWord?`<div class="memory-mini-4line">${q({word:this.lastMatchedWord.en,mode:"answer",compact:!0})}</div>`:""}
          </div>

          <div class="memory-grid is-pairs-${this.pairCount}">
            ${this.cards.map(s=>`
                  <button type="button" class="mem-card ${s.flipped||s.matched?"is-flipped":""} ${s.matched?"is-matched":""} is-kind-${s.kind}" data-action="mem-flip" data-uid="${s.uid}">
                    <div class="mem-card-inner">
                      <div class="mem-card-back">
                        <span class="mem-back-badge">${s.kind==="en"?"EN":"日"}</span>
                        <span class="mem-back-mark">★</span>
                      </div>
                      <div class="mem-card-front">
                        ${s.kind==="en"?`<div class="mem-art">${j(s.word.illustrationKey,s.word)}</div>
                               <div class="mem-en">${g(s.word.en)}</div>`:`<span class="mem-ja-tag">にほんご</span>
                               <div class="mem-ja">${g(s.word.ja)}</div>`}
                      </div>
                    </div>
                  </button>
                `).join("")}
          </div>
        </section>
      `:this.container.innerHTML=`
        <section class="mode-view memory-view">
          <div class="result-card">
            ${this.isNewBest?'<div class="new-best-ribbon">NEW RECORD! 最小手数こうしん！</div>':""}
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">ぜんぶのペアを見つけたよ！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>めくった回数</span>
                <strong>${this.turns} 手</strong>
              </div>
              <div class="result-stat-box">
                <span>クリアタイム</span>
                <strong>${tt(Math.floor(this.elapsedSec))}</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="mem-start">もういちど遊ぶ</button>
              <button type="button" class="btn-secondary" data-action="mem-setup">設定をかえる</button>
              <button type="button" class="btn-ghost" data-action="mem-home">ホームへ</button>
            </div>
          </div>
        </section>
      `,this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target?.closest("[data-action]");if(!t)return;let s=t.dataset.action;if(s==="mem-pairs")this.pairCount=Number(t.dataset.pairs)===4?4:6,c.playSfx("tap"),this.render();else if(s==="mem-grade")this.gradeBand=t.dataset.grade||"all",c.playSfx("tap"),this.render();else if(s==="mem-cat")this.category=t.dataset.cat||"all",c.playSfx("tap"),this.render();else if(s==="mem-start")this.startGame();else if(s==="mem-setup")this.phase="ready",this.combo=0,this.callbacks.onStateChange(0,0,!1),this.render();else if(s==="mem-home")this.callbacks.onExitHome();else if(s==="mem-flip"){let a=t.dataset.uid;a&&this.flipCard(a)}else s==="mem-speak"&&this.lastMatchedWord&&c.speakWord(this.lastMatchedWord.en,{triggerEl:t})})}};function tt(o){let e=Math.floor(o/60),t=o%60;return`${e}:${String(t).padStart(2,"0")}`}function st(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}var Re=5,rt=class{container=null;category="all";gradeBand="all";phase="ready";queue=[];qIndex=0;tiles=[];pickedTileIds=[];score=0;streak=0;maxStreak=0;correctCount=0;mistakeCount=0;questionSolved=!1;feedbackText="";feedbackType="neutral";callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.streak=0,this.maxStreak=0,this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.container=null}onKeyDown(e){if(this.phase!=="playing"||this.questionSolved)return;if(e.key==="Backspace"){e.preventDefault(),this.undoLastLetter();return}if(e.key==="Enter"){e.preventDefault(),this.checkAnswer();return}let t=e.key.toLowerCase();if(/^[a-z]$/.test(t)){let s=this.tiles.find(a=>!a.used&&a.char===t);s&&this.pickTile(s.id)}}getCurrentWord(){return this.queue[this.qIndex]||null}getCleanTarget(e){return e.en.toLowerCase().replace(/\s+/g,"")}getAssembledText(){let e=this.getCurrentWord();if(!e)return"";let t=this.pickedTileIds.map(i=>this.tiles.find(r=>r.id===i)?.char||"").join(""),s="",a=0;for(let i=0;i<e.en.length&&a<t.length;i++)e.en[i]===" "?s+=" ":s+=t[a++];return s}speakCurrent(e=0,t){let s=this.getCurrentWord();if(!s)return;let a=t??this.container?.querySelector('[data-action="spell-speak"]');c.speakWord(s.en,{delayMs:e,triggerEl:a})}startRound(){w.dismiss(),k.clear();let e=s=>{if(!/^[a-zA-Z\s]+$/.test(s.en))return!1;let a=s.en.replace(/\s+/g,"").length;return a>=2&&a<=12},t=Q(this.category,this.gradeBand).filter(e);if(t.length<Re){let s=z(this.category).filter(a=>e(a)&&!t.some(i=>i.id===a.id));t=[...t,...it(s).slice(0,Re-t.length)]}if(t.length<Re){let s=$.filter(a=>e(a)&&!t.some(i=>i.id===a.id));t=[...t,...it(s).slice(0,Re-t.length)]}this.queue=it(t).slice(0,Re),this.qIndex=0,this.score=0,this.streak=0,this.maxStreak=0,this.correctCount=0,this.mistakeCount=0,this.phase="playing",this.loadQuestion(),this.callbacks.onStateChange(0,0,!1),this.render(),this.speakCurrent(140)}loadQuestion(){let e=this.getCurrentWord();if(!e)return;let t=this.getCleanTarget(e),s=it(t.split(""));this.tiles=s.map((a,i)=>({id:i,char:a,used:!1})),this.pickedTileIds=[],this.questionSolved=!1,this.feedbackText=y("spell").greeting,this.feedbackType="neutral"}pickTile(e){if(this.questionSolved)return;let t=this.tiles.find(a=>a.id===e);if(!t||t.used)return;t.used=!0,this.pickedTileIds.push(t.id),c.playSfx("tap");let s=this.getCurrentWord();s&&this.pickedTileIds.length===this.getCleanTarget(s).length?this.checkAnswer():this.render()}undoLastLetter(){if(this.questionSolved||this.pickedTileIds.length===0)return;let e=this.pickedTileIds.pop(),t=this.tiles.find(s=>s.id===e);t&&(t.used=!1),c.playSfx("tap"),this.render()}clearLetters(){this.questionSolved||(this.tiles.forEach(e=>e.used=!1),this.pickedTileIds=[],c.playSfx("tap"),this.render())}giveHint(){let e=this.getCurrentWord();if(!e||this.questionSolved)return;let t=this.getCleanTarget(e),s=0;for(;s<this.pickedTileIds.length&&this.tiles.find(i=>i.id===this.pickedTileIds[s])?.char===t[s];)s++;for(;this.pickedTileIds.length>s;){let a=this.pickedTileIds.pop(),i=this.tiles.find(r=>r.id===a);i&&(i.used=!1)}if(s<t.length){let a=t[s],i=this.tiles.find(r=>!r.used&&r.char===a);i&&this.pickTile(i.id)}}checkAnswer(){let e=this.getCurrentWord();if(!e||this.questionSolved)return;let t=this.getCleanTarget(e),s=this.pickedTileIds.map(r=>this.tiles.find(n=>n.id===r)?.char||"").join(""),a=y("spell"),i=!1;if(s===t?(i=!0,this.questionSolved=!0,this.correctCount+=1,this.streak+=1,this.maxStreak=Math.max(this.maxStreak,this.streak),this.score+=100+Math.min(50,(this.streak-1)*15),this.feedbackText=this.streak>=2?`${this.streak}コンボ！${a.cheerCorrect[this.correctCount%a.cheerCorrect.length]}`:a.cheerCorrect[this.correctCount%a.cheerCorrect.length],this.feedbackType="good",P(e.id),B("spell",!0),F(r=>{r.spellBestStreak=Math.max(r.spellBestStreak,this.streak)}),c.playComboSfx(this.streak),this.callbacks.onStateChange(this.score,this.streak,!1)):(this.streak=0,this.mistakeCount+=1,this.feedbackText="おしい！もういちどならべてみよう（ヒントも使えるよ）",this.feedbackType="bad",B("spell",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1)),this.render(),i){let r=this.container?.querySelector(".spell-fourline-box");k.trigger(this.streak,r),this.speakCurrent(300)}}nextQuestion(){if(this.qIndex+1>=this.queue.length){c.stopSpeech(),k.clear(),this.phase="result";let e=this.correctCount===this.queue.length&&this.mistakeCount===0;K("spell",e),this.callbacks.onStateChange(this.score,this.streak,!0),this.render(),e?w.show({badgeText:"★ PERFECT SPELLING ★",title:"パーフェクト！全問せいかい！",subtitle:`${this.queue.length}もん 1回もまちがえずに つづりを完成したよ！`,stats:[{label:"せいかい数",value:`${this.correctCount} / ${this.queue.length}`},{label:"スコア",value:`${this.score}てん`},{label:"最大コンボ",value:`${this.maxStreak}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()}):c.playSfx("clear")}else this.qIndex+=1,this.loadQuestion(),this.render(),this.speakCurrent(140)}render(){if(!this.container)return;let e=y("spell"),t=S();if(this.phase==="ready")this.container.innerHTML=`
        <section class="mode-view spell-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">スペルチャレンジ</h2>
                <p class="setup-desc">イラストと日本語をみて、文字タイルをならべて英単語のつづりを完成させよう！（キーボード入力もOK）</p>
                <div class="best-pill-row">
                  <span class="best-pill">さいこう連続正解：<strong>${t.spellBestStreak}もん</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${U.map(s=>`<button type="button" class="seg-btn ${this.gradeBand===s?"is-active":""}" data-action="spell-grade" data-grade="${s}">${N[s]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="spell-cat" data-cat="all">すべて</button>
                ${L.map(s=>`<button type="button" class="cat-chip ${this.category===s.id?"is-active":""}" data-action="spell-cat" data-cat="${s.id}" style="--chip-color:${s.color}; --chip-bg:${s.softBg}">${s.labelJa}</button>`).join("")}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="spell-start">5問チャレンジをスタート！</button>
            </div>
          </div>
        </section>
      `;else if(this.phase==="playing"){let s=this.getCurrentWord(),a=this.getAssembledText();this.container.innerHTML=`
        <section class="mode-view spell-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">もんだい</span>
              <strong class="hud-val">${this.qIndex+1} / ${this.queue.length}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">スコア</span>
              <strong class="hud-val">${this.score}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.streak}</strong>
                ${J(this.streak)}
              </div>
            </div>
          </div>

          <div class="spell-stage">
            <div class="spell-card-panel">
              <div class="spell-art">${j(s.illustrationKey,s)}</div>
              <div class="spell-clue-row">
                <div class="spell-ja">${g(s.ja)}</div>
                <button type="button" class="btn-speak-large" data-action="spell-speak">
                  ${I}
                  <span>発音を聴く</span>
                </button>
              </div>
            </div>

            <div class="spell-work-panel">
              <div class="spell-guide-row">
                <img class="prompt-char" src="${e.image}" alt="${e.nameJa}" />
                <div class="karuta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
              </div>

              <div class="spell-fourline-box ${this.questionSolved?"is-solved":""}">
                ${q({word:s.en,mode:"answer",customText:a,showPlaceholderSlots:s.en.length})}
              </div>

              <div class="spell-tiles">
                ${this.tiles.map(i=>`<button type="button" class="letter-tile ${i.used?"is-used":""}" data-action="spell-tile" data-tile-id="${i.id}" ${i.used||this.questionSolved?"disabled":""}>${g(i.char)}</button>`).join("")}
              </div>

              <div class="spell-controls">
                ${this.questionSolved?`<button type="button" class="btn-primary btn-lg" data-action="spell-next">${this.qIndex+1>=this.queue.length?"けっかをみる":"つぎのもんだい ▶"}</button>`:`<button type="button" class="btn-secondary" data-action="spell-undo">1文字もどす</button>
                       <button type="button" class="btn-secondary" data-action="spell-clear">ぜんぶ消す</button>
                       <button type="button" class="btn-accent" data-action="spell-hint">ヒント（1文字入れる）</button>`}
              </div>
            </div>
          </div>
        </section>
      `}else this.container.innerHTML=`
        <section class="mode-view spell-view">
          <div class="result-card">
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">スペルチャレンジ クリア！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>せいかい数</span>
                <strong>${this.correctCount} / ${this.queue.length}</strong>
              </div>
              <div class="result-stat-box">
                <span>スコア</span>
                <strong>${this.score} てん</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxStreak} れんぞく</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="spell-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="spell-setup">カテゴリをかえる</button>
              <button type="button" class="btn-ghost" data-action="spell-home">ホームへ</button>
            </div>
          </div>
        </section>
      `;this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target?.closest("[data-action]");if(!t)return;let s=t.dataset.action;if(s==="spell-grade")this.gradeBand=t.dataset.grade||"all",c.playSfx("tap"),this.render();else if(s==="spell-cat")this.category=t.dataset.cat||"all",c.playSfx("tap"),this.render();else if(s==="spell-start")this.startRound();else if(s==="spell-setup")this.phase="ready",this.streak=0,this.callbacks.onStateChange(0,0,!1),this.render();else if(s==="spell-home")this.callbacks.onExitHome();else if(s==="spell-speak")this.speakCurrent(0,t);else if(s==="spell-tile"){let a=Number(t.dataset.tileId);Number.isFinite(a)&&this.pickTile(a)}else s==="spell-undo"?this.undoLastLetter():s==="spell-clear"?this.clearLetters():s==="spell-hint"?this.giveHint():s==="spell-next"&&this.nextQuestion()})}};function it(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}var Ra={all:"ぜんぶ","3-4":"3・4年生","5-6":"5・6年生"},Wa=[5,10];function Gt(o){return/^[a-zA-Z]+$/.test(o.en)?o.en.length>=2&&o.en.length<=12:!1}function qs(o){if(!/^[a-zA-Z\s]+$/.test(o.en))return!1;let e=o.en.replace(/\s+/g,"").length;return e>=2&&e<=12}function ie(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1));[e[t],e[s]]=[e[s],e[t]]}return e}function Pa(o){let e=o.split("");if(new Set(e).size<=1)return e;let s=ie(e),a=0;for(;s.join("")===o&&a<16;)s=ie(e),a+=1;if(s.join("")===o){let i=s.findIndex(r=>r!==s[0]);i>0&&([s[0],s[i]]=[s[i],s[0]])}return s}var ot=class{container=null;category="all";gradeBand="all";wordSource="learned";roundLength=5;phase="ready";queue=[];qIndex=0;tiles=[];slots=[];score=0;combo=0;maxCombo=0;correctCount=0;mistakeCount=0;hintsUsed=0;isNewBest=!1;questionSolved=!1;wrongFlash=!1;feedbackText="";feedbackType="neutral";wrongTimer=null;callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.combo=0,this.maxCombo=0;let t=this.getLearnedMatchingWords().length;this.wordSource=t>0?"learned":"all",this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){this.clearWrongTimer(),c.stopSpeech(),w.dismiss(),k.clear(),this.container&&(this.container.onclick=null),this.container=null}onKeyDown(e){if(this.phase!=="playing")return;if(this.questionSolved){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.nextQuestion());return}if(e.key==="Backspace"){e.preventDefault(),this.removeLastPlacedTile();return}if(e.key==="Enter"){e.preventDefault(),this.isAllSlotsFilled()&&this.checkAnswer();return}let t=e.key.toLowerCase();if(/^[a-z]$/.test(t)){let s=this.tiles.find(a=>!a.used&&a.char===t);s&&(e.preventDefault(),this.placeTile(s.id))}}clearWrongTimer(){this.wrongTimer!==null&&(window.clearTimeout(this.wrongTimer),this.wrongTimer=null)}getCurrentWord(){return this.queue[this.qIndex]||null}getCleanTarget(e){return e.en.toLowerCase().replace(/\s+/g,"")}getFilteredPool(){let e=Q(this.category,this.gradeBand),t=e.filter(Gt);if(t.length>=this.roundLength)return t;let s=e.filter(qs);return s.length>t.length?s:t}getLearnedMatchingWords(){let e=new Set(S().studiedWordIds);return this.getFilteredPool().filter(t=>e.has(t.id))}buildRoundQueue(){let e=this.roundLength,t=this.getFilteredPool(),s=new Set(S().studiedWordIds),a=[];if(this.wordSource==="learned"){if(a=[...ie(t.filter(r=>s.has(r.id))).slice(0,e)],a.length<e&&this.category!=="all"){let r=ie($.filter(l=>s.has(l.id)&&Gt(l)&&!a.some(d=>d.id===l.id))),n=ie(t.filter(l=>!a.some(d=>d.id===l.id)));a=[...a,...n.slice(0,e-a.length)],a.length<e&&(a=[...a,...r.slice(0,e-a.length)])}else if(a.length<e){let r=ie(t.filter(n=>!a.some(l=>l.id===n.id)));a=[...a,...r.slice(0,e-a.length)]}}else a=ie(t).slice(0,e);if(a.length<e){let i=ie(z(this.category).filter(r=>qs(r)&&!a.some(n=>n.id===r.id)));a=[...a,...i.slice(0,e-a.length)]}if(a.length<e){let i=ie($.filter(r=>Gt(r)&&!a.some(n=>n.id===r.id)));a=[...a,...i.slice(0,e-a.length)]}return a.slice(0,e)}getAssembledDisplayText(){let e=this.getCurrentWord();if(!e)return"";let t=0,s=[];for(let i=0;i<e.en.length;i++)if(e.en[i]===" ")s.push(" ");else{let r=this.slots[t],n=r&&r.tileId!==null&&this.tiles.find(l=>l.id===r.tileId)?.char||"";s.push(n||"·"),t+=1}let a=-1;for(let i=s.length-1;i>=0;i--)if(s[i]!=="·"&&s[i]!==" "){a=i;break}return a<0?"":s.slice(0,a+1).join("")}isAllSlotsFilled(){return this.slots.length>0&&this.slots.every(e=>e.tileId!==null)}speakCurrent(e=.88,t=0,s){let a=this.getCurrentWord();if(!a)return;let i=e<.75?'[data-action="wp-speak-slow"]':'[data-action="wp-speak"]',r=s??this.container?.querySelector(i);c.speakWord(a.en,{rate:e,delayMs:t,triggerEl:r})}startRound(){this.clearWrongTimer(),w.dismiss(),k.clear(),this.queue=this.buildRoundQueue(),this.qIndex=0,this.score=0,this.combo=0,this.maxCombo=0,this.correctCount=0,this.mistakeCount=0,this.hintsUsed=0,this.isNewBest=!1,this.phase="playing",this.loadQuestion(),this.callbacks.onStateChange(0,0,!1),this.render(),this.speakCurrent(.88,160)}loadQuestion(){this.clearWrongTimer();let e=this.getCurrentWord();if(!e)return;let t=this.getCleanTarget(e),s=Pa(t);this.tiles=s.map((a,i)=>({id:i,char:a,used:!1})),this.slots=t.split("").map(()=>({tileId:null,hinted:!1})),this.questionSolved=!1,this.wrongFlash=!1,this.feedbackText=y("wordpuzzle").greeting,this.feedbackType="neutral"}placeTile(e){if(this.questionSolved)return;let t=this.tiles.find(a=>a.id===e);if(!t||t.used)return;let s=this.slots.findIndex(a=>a.tileId===null);s<0||(this.clearWrongTimer(),this.wrongFlash=!1,t.used=!0,this.slots[s]={tileId:t.id,hinted:!1},c.playSfx("tap"),this.isAllSlotsFilled()?this.checkAnswer():this.render())}removeSlotAt(e){if(this.questionSolved)return;let t=this.slots[e];if(!t||t.tileId===null)return;let s=this.tiles.find(a=>a.id===t.tileId);s&&(s.used=!1),this.slots[e]={tileId:null,hinted:!1},this.wrongFlash=!1,c.playSfx("tap"),this.render()}removeLastPlacedTile(){if(!this.questionSolved){for(let e=this.slots.length-1;e>=0;e--)if(this.slots[e].tileId!==null){this.removeSlotAt(e);return}}}resetCurrentWord(){this.questionSolved||(this.clearWrongTimer(),this.wrongFlash=!1,this.tiles.forEach(e=>{e.used=!1}),this.slots=this.slots.map(()=>({tileId:null,hinted:!1})),this.feedbackText="もういちど最初からならべてみよう！",this.feedbackType="neutral",c.playSfx("tap"),this.render())}shuffleRemainingTiles(){if(this.questionSolved)return;let e=this.tiles.filter(a=>!a.used);if(e.length<=1){c.playSfx("tap");return}let t=this.tiles.filter(a=>a.used),s=ie(e);this.tiles=[...s,...t],c.playSfx("flip"),this.render()}giveHint(){let e=this.getCurrentWord();if(!e||this.questionSolved)return;let t=this.getCleanTarget(e),s=-1;for(let r=0;r<t.length;r++){let n=this.slots[r];if((n.tileId!==null?this.tiles.find(d=>d.id===n.tileId)?.char:null)!==t[r]){s=r;break}}if(s<0)return;let a=t[s];if(this.slots[s].tileId!==null){let r=this.tiles.find(n=>n.id===this.slots[s].tileId);r&&(r.used=!1),this.slots[s]={tileId:null,hinted:!1}}let i=this.tiles.find(r=>!r.used&&r.char===a);if(!i)for(let r=s+1;r<this.slots.length;r++){let n=this.slots[r].tileId;if(n===null)continue;let l=this.tiles.find(d=>d.id===n);if(l&&l.char===a&&l.char!==t[r]){this.slots[r]={tileId:null,hinted:!1},l.used=!1,i=l;break}}if(!i)for(let r=s+1;r<this.slots.length;r++){let n=this.slots[r].tileId;if(n===null)continue;let l=this.tiles.find(d=>d.id===n);if(l&&l.char===a){this.slots[r]={tileId:null,hinted:!1},l.used=!1,i=l;break}}i&&(this.hintsUsed+=1,i.used=!0,this.slots[s]={tileId:i.id,hinted:!0},this.wrongFlash=!1,c.playSfx("reveal"),this.isAllSlotsFilled()?this.checkAnswer():(this.feedbackText=`ヒント！「${a}」をいれたよ！`,this.feedbackType="neutral",this.render()))}checkAnswer(){let e=this.getCurrentWord();if(!e||this.questionSolved)return;let t=this.getCleanTarget(e),s=this.slots.map(i=>i.tileId!==null&&this.tiles.find(r=>r.id===i.tileId)?.char||"").join(""),a=y("wordpuzzle");if(s===t){this.questionSolved=!0,this.wrongFlash=!1,this.correctCount+=1,this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo);let i=100,r=Math.min(80,(this.combo-1)*20);this.score+=i+r,this.feedbackText=this.combo>=2?`${this.combo}コンボ！${a.cheerCorrect[this.correctCount%a.cheerCorrect.length]}`:a.cheerCorrect[this.correctCount%a.cheerCorrect.length],this.feedbackType="good",P(e.id),B("wordpuzzle",!0),F(l=>{l.wordPuzzleBestStreak=Math.max(l.wordPuzzleBestStreak,this.combo)}),c.playComboSfx(this.combo),this.callbacks.onStateChange(this.score,this.combo,!1),this.render();let n=this.container?.querySelector(".wp-fourline-box");k.trigger(this.combo,n),this.speakCurrent(.88,280)}else this.combo=0,this.mistakeCount+=1,this.wrongFlash=!0,this.feedbackText=a.cheerTryAgain[this.mistakeCount%a.cheerTryAgain.length],this.feedbackType="bad",B("wordpuzzle",!1),c.playSfx("wrong"),this.callbacks.onStateChange(this.score,0,!1),this.render(),this.clearWrongTimer(),this.wrongTimer=window.setTimeout(()=>{this.wrongFlash=!1,this.wrongTimer=null,this.container?.querySelector(".wp-slots-row")?.classList.remove("is-wrong-shake")},480)}nextQuestion(){if(this.qIndex+1>=this.queue.length){c.stopSpeech(),k.clear(),this.phase="result";let e=S().wordPuzzleBestScore;this.isNewBest=this.score>e&&this.score>0,F(s=>{s.wordPuzzleBestScore=Math.max(s.wordPuzzleBestScore,this.score),s.wordPuzzleBestStreak=Math.max(s.wordPuzzleBestStreak,this.maxCombo)});let t=this.correctCount===this.queue.length&&this.mistakeCount===0;K("wordpuzzle",t),this.callbacks.onStateChange(this.score,this.combo,!0),this.render(),t?w.show({badgeText:"★ PERFECT PUZZLE ★",title:"パーフェクト！全問クリア！",subtitle:`${this.queue.length}もん 1回もまちがえずに ワードパズルをかんせいしたよ！`,stats:[{label:"せいかい数",value:`${this.correctCount} / ${this.queue.length}`},{label:"スコア",value:`${this.score}てん`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もういちど挑戦",secondaryLabel:"けっかをみる",onPrimary:()=>this.startRound()}):c.playSfx("clear")}else this.qIndex+=1,this.loadQuestion(),this.render(),this.speakCurrent(.88,160)}renderSlotsMarkup(e){let t=[],s=0;for(let a=0;a<e.en.length;a++){if(e.en[a]===" "){t.push('<span class="wp-slot-space" aria-hidden="true"></span>');continue}let i=s,r=this.slots[i],n=r&&r.tileId!==null?this.tiles.find(u=>u.id===r.tileId):null,l=!!n,d=!!r?.hinted;t.push(`
        <button
          type="button"
          class="wp-slot ${l?"is-filled":"is-empty"} ${d?"is-hinted":""} ${this.questionSolved?"is-solved":""}"
          data-action="wp-slot"
          data-slot-idx="${i}"
          ${!l||this.questionSolved?"disabled":""}
          aria-label="${l?`${n.char} をはずす`:`${i+1}文字目のわく`}"
        >
          <span class="wp-slot-char">${l?g(n.char):""}</span>
        </button>
      `),s+=1}return t.join("")}render(){if(!this.container)return;let e=y("wordpuzzle"),t=S();if(this.phase==="ready"){let s=this.getLearnedMatchingWords().length,a=this.getFilteredPool().length,i="";this.wordSource==="learned"?s===0?i="※ このじょうけんでは まだ覚えた単語がないため、すべての単語から出題するよ！":s<this.roundLength?i=`※ 覚えた単語 ${s}語を優先して出題し、たりない分は他の単語をまぜるよ！`:i=`※ 覚えた単語（${s}語）のなかから出題するよ！復習にぴったり！`:i=`※ えらんだ条件の ${a}語からランダムに出題するよ！`,this.container.innerHTML=`
        <section class="mode-view wordpuzzle-view">
          <div class="setup-card">
            <div class="setup-hero">
              <img class="setup-char" src="${e.image}" alt="${e.nameJa}" />
              <div class="setup-intro">
                <h2 class="setup-title">ワードパズル</h2>
                <p class="setup-desc">バラバラになったアルファベットのタイルをならびかえて、英単語をかんせいさせよう！タイルをタップしても、キーボードでうってもOKだよ。</p>
                <div class="best-pill-row">
                  <span class="best-pill">ベストスコア：<strong>${t.wordPuzzleBestScore}てん</strong></span>
                  <span class="best-pill">さいこうコンボ：<strong>${t.wordPuzzleBestStreak}れんぞく</strong></span>
                </div>
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">出題する単語をえらぶ</label>
              <div class="segmented-control">
                <button type="button" class="seg-btn ${this.wordSource==="learned"?"is-active":""}" data-action="wp-source" data-source="learned">
                  覚えた単語から（${s}語）
                </button>
                <button type="button" class="seg-btn ${this.wordSource==="all"?"is-active":""}" data-action="wp-source" data-source="all">
                  すべての単語から（${a}語）
                </button>
              </div>
              <p class="wp-source-note">${g(i)}</p>
            </div>

            <div class="setup-section">
              <label class="setup-label">学年レベルをえらぶ</label>
              <div class="segmented-control">
                ${U.map(r=>`<button type="button" class="seg-btn ${this.gradeBand===r?"is-active":""}" data-action="wp-grade" data-grade="${r}">${Ra[r]}</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">もんだい数をえらぶ</label>
              <div class="segmented-control">
                ${Wa.map(r=>`<button type="button" class="seg-btn ${this.roundLength===r?"is-active":""}" data-action="wp-count" data-count="${r}">${r}もんチャレンジ</button>`).join("")}
              </div>
            </div>

            <div class="setup-section">
              <label class="setup-label">カテゴリをえらぶ</label>
              <div class="category-strip is-wrap">
                <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="wp-cat" data-cat="all">すべて</button>
                ${L.map(r=>`<button type="button" class="cat-chip ${this.category===r.id?"is-active":""}" data-action="wp-cat" data-cat="${r.id}" style="--chip-color:${r.color}; --chip-bg:${r.softBg}">${r.labelJa}</button>`).join("")}
              </div>
            </div>

            <div class="setup-actions">
              <button type="button" class="btn-primary btn-lg" data-action="wp-start">${this.roundLength}問ワードパズルをスタート！</button>
            </div>
          </div>
        </section>
      `}else if(this.phase==="playing"){let s=this.getCurrentWord(),a=L.find(l=>l.id===s.category)||L[0],i=this.getAssembledDisplayText(),r=this.getCleanTarget(s).length,n=(this.qIndex+(this.questionSolved?1:0))/this.queue.length*100;this.container.innerHTML=`
        <section class="mode-view wordpuzzle-view is-playing">
          <div class="game-hud-bar">
            <div class="hud-stat">
              <span class="hud-label">もんだい</span>
              <strong class="hud-val">${this.qIndex+1} / ${this.queue.length}</strong>
            </div>
            <div class="hud-stat">
              <span class="hud-label">スコア</span>
              <strong class="hud-val">${this.score}</strong>
            </div>
            <div class="hud-stat hud-stat-combo">
              <span class="hud-label">コンボ</span>
              <div class="hud-combo-row">
                <strong class="hud-val is-combo">${this.combo}</strong>
                ${J(this.combo)}
              </div>
            </div>
            <button type="button" class="btn-ghost btn-sm" data-action="wp-setup">せっていへ</button>
          </div>

          <div class="listening-progress-track">
            <div class="listening-progress-fill wp-progress-fill" style="width:${n}%"></div>
          </div>

          <div class="wp-stage">
            <div class="wp-card-panel">
              <div class="wp-card-badges">
                <span class="badge-cat" style="background:${a.softBg}; color:${a.color}">${g(a.labelJa)}</span>
                <span class="badge-meta">${r}もじ</span>
              </div>
              <div class="wp-art">${j(s.illustrationKey,s)}</div>
              <div class="wp-ja">${g(s.ja)}</div>
              <div class="wp-speak-row">
                <button type="button" class="btn-speak-large" data-action="wp-speak">
                  ${I}
                  <span>発音を聴く</span>
                </button>
                <button type="button" class="btn-secondary btn-sm wp-slow-btn" data-action="wp-speak-slow" title="ゆっくり再生する">
                  🐢 ゆっくり
                </button>
              </div>
            </div>

            <div class="wp-work-panel">
              <div class="wp-guide-row">
                <img class="prompt-char" src="${e.image}" alt="${e.nameJa}" />
                <div class="karuta-feedback is-${this.feedbackType}">${g(this.feedbackText)}</div>
              </div>

              <div class="wp-fourline-box ${this.questionSolved?"is-solved":""}">
                ${q({word:s.en,mode:"answer",customText:this.questionSolved?s.en:i,showPlaceholderSlots:s.en.length})}
              </div>

              <div class="wp-slots-wrap">
                <div class="wp-slots-hint-label">${this.questionSolved?"かんせい！4線の位置もチェックしよう":"入れた文字をタップするとはずせるよ"}</div>
                <div class="wp-slots-row ${this.wrongFlash?"is-wrong-shake":""}" role="group" aria-label="こたえのわく">
                  ${this.renderSlotsMarkup(s)}
                </div>
              </div>

              <div class="wp-tiles-tray" role="group" aria-label="アルファベットタイル">
                ${this.tiles.map(l=>`<button
                      type="button"
                      class="wp-tile ${l.used?"is-used":""}"
                      data-action="wp-tile"
                      data-tile-id="${l.id}"
                      ${l.used||this.questionSolved?"disabled":""}
                    >${g(l.char)}</button>`).join("")}
              </div>

              <div class="wp-controls">
                ${this.questionSolved?`<button type="button" class="btn-primary btn-lg" data-action="wp-next">${this.qIndex+1>=this.queue.length?"けっかをみる ▶":"つぎのもんだい ▶"}</button>`:`<button type="button" class="btn-accent" data-action="wp-hint">💡 ヒント</button>
                       <button type="button" class="btn-secondary" data-action="wp-shuffle">🔀 シャッフル</button>
                       <button type="button" class="btn-secondary" data-action="wp-reset">↺ やり直す</button>`}
              </div>
            </div>
          </div>
        </section>
      `}else{let s=this.correctCount===this.queue.length&&this.mistakeCount===0;this.container.innerHTML=`
        <section class="mode-view wordpuzzle-view">
          <div class="result-card">
            ${s?'<div class="perfect-ribbon">★ パーフェクト！全問クリア ★</div>':""}
            ${this.isNewBest?'<div class="new-best-ribbon">NEW RECORD! ベストスコアこうしん！</div>':""}
            <img class="result-char" src="${e.image}" alt="${e.nameJa}" />
            <h2 class="result-title">ワードパズル クリア！</h2>
            <div class="result-stats-grid">
              <div class="result-stat-box">
                <span>せいかい数</span>
                <strong>${this.correctCount} / ${this.queue.length}</strong>
              </div>
              <div class="result-stat-box">
                <span>スコア</span>
                <strong>${this.score} てん</strong>
              </div>
              <div class="result-stat-box">
                <span>最大コンボ</span>
                <strong>${this.maxCombo} れんぞく</strong>
              </div>
              <div class="result-stat-box">
                <span>ヒント回数</span>
                <strong>${this.hintsUsed} かい</strong>
              </div>
            </div>
            <div class="result-actions">
              <button type="button" class="btn-primary btn-lg" data-action="wp-start">もういちど挑戦</button>
              <button type="button" class="btn-secondary" data-action="wp-setup">条件をかえる</button>
              <button type="button" class="btn-ghost" data-action="wp-home">ホームへ</button>
            </div>
          </div>
        </section>
      `}this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target?.closest("[data-action]");if(!t)return;let s=t.dataset.action;if(s==="wp-source"){let a=t.dataset.source;(a==="learned"||a==="all")&&(this.wordSource=a,c.playSfx("tap"),this.render())}else if(s==="wp-grade")this.gradeBand=t.dataset.grade||"all",c.playSfx("tap"),this.render();else if(s==="wp-count"){let a=Number(t.dataset.count);(a===5||a===10)&&(this.roundLength=a,c.playSfx("tap"),this.render())}else if(s==="wp-cat")this.category=t.dataset.cat||"all",c.playSfx("tap"),this.render();else if(s==="wp-start")this.startRound();else if(s==="wp-setup")this.clearWrongTimer(),c.stopSpeech(),w.dismiss(),k.clear(),this.phase="ready",this.combo=0,this.callbacks.onStateChange(0,0,!1),this.render();else if(s==="wp-home")this.callbacks.onExitHome();else if(s==="wp-speak")this.speakCurrent(.88,0,t);else if(s==="wp-speak-slow")this.speakCurrent(.62,0,t);else if(s==="wp-tile"){let a=Number(t.dataset.tileId);Number.isFinite(a)&&this.placeTile(a)}else if(s==="wp-slot"){let a=Number(t.dataset.slotIdx);Number.isFinite(a)&&this.removeSlotAt(a)}else s==="wp-hint"?this.giveHint():s==="wp-shuffle"?this.shuffleRemainingTiles():s==="wp-reset"?this.resetCurrentWord():s==="wp-next"&&this.nextQuestion()})}};var Ha=new Set(["b","d","f","h","k","l","t"]),Na=new Set(["g","j","p","q","y"]),ja=new Set(["i","j"]),Ga=new Set(["i","l","j","f","t","r"]),za=new Set(["m","w"]),Us="abcdefghijklmnopqrstuvwxyz".split("");function Ks(o){return Ha.has(o)?"ascender":Na.has(o)?"descender":"xheight"}function nt(o){let t=o.toLowerCase().trim().split(""),s=t.map(u=>u===" "?.55:1),a=s.reduce((u,h)=>u+h,0);if(a<=0)return[];let i=Math.min(.92,Math.max(.52,a*.145)),r=(1-i)/2,n=[],l=r,d=0;for(let u=0;u<t.length;u++){let h=t[u],p=s[u]/a*i;if(h!==" "){let m=p*.04,b=l+m,x=l+p-m;n.push({index:d++,expectedChar:h,x0:b,x1:x,centerX:(b+x)/2})}l+=p}return n}function Kt(o,e){if(e.length===0||o.points.length===0)return-1;let t=0;for(let r of o.points)t+=r.x;let s=t/o.points.length;for(let r of e)if(s>=r.x0&&s<=r.x1)return r.index;let a=0,i=1/0;for(let r of e){let n=Math.abs(s-r.centerX);n<i&&(i=n,a=r.index)}return a}var Oa={a:[[[[.74,.3],[.55,.16],[.26,.24],[.18,.54],[.3,.84],[.58,.84],[.76,.64]],[[.78,.18],[.78,.88]]],[[[.72,.28],[.46,.16],[.2,.36],[.22,.72],[.48,.86],[.74,.68],[.76,.2],[.78,.86],[.88,.88]]]],b:[[[[.24,.08],[.24,.9]],[[.24,.52],[.44,.38],[.72,.44],[.8,.64],[.7,.86],[.44,.9],[.24,.8]]]],c:[[[[.78,.28],[.58,.16],[.3,.24],[.18,.5],[.3,.78],[.58,.86],[.78,.74]]]],d:[[[[.76,.5],[.56,.38],[.28,.46],[.2,.66],[.3,.86],[.56,.9],[.76,.78]],[[.76,.08],[.76,.9]]]],e:[[[[.22,.52],[.8,.52],[.76,.28],[.52,.16],[.24,.28],[.18,.56],[.3,.82],[.6,.86],[.78,.76]]],[[[.22,.48],[.78,.48]],[[.78,.44],[.68,.2],[.42,.16],[.2,.36],[.22,.72],[.48,.86],[.78,.78]]]],f:[[[[.74,.16],[.58,.08],[.44,.18],[.42,.42],[.42,.9]],[[.22,.42],[.68,.42]]]],g:[[[[.75,.26],[.5,.14],[.22,.26],[.22,.5],[.5,.6],[.75,.48]],[[.76,.16],[.76,.8],[.6,.94],[.3,.88]]]],h:[[[[.24,.08],[.24,.9]],[[.24,.54],[.44,.4],[.68,.44],[.76,.62],[.76,.9]]]],i:[[[[.5,.36],[.5,.9]],[[.49,.14],[.51,.18]]]],j:[[[[.56,.32],[.56,.8],[.44,.92],[.26,.86]],[[.55,.12],[.57,.16]]]],k:[[[[.24,.08],[.24,.9]],[[.74,.4],[.26,.64]],[[.38,.58],[.76,.9]]],[[[.24,.08],[.24,.9]],[[.74,.4],[.26,.64],[.76,.9]]]],l:[[[[.5,.08],[.5,.92]]],[[[.46,.08],[.46,.84],[.58,.92]]]],m:[[[[.12,.24],[.12,.86]],[[.12,.4],[.28,.22],[.46,.26],[.5,.46],[.5,.86]],[[.5,.4],[.66,.22],[.84,.26],[.88,.46],[.88,.86]]],[[[.12,.24],[.12,.86],[.14,.4],[.32,.22],[.5,.36],[.5,.86],[.52,.4],[.7,.22],[.88,.36],[.88,.86]]]],n:[[[[.22,.22],[.22,.88]],[[.22,.4],[.42,.2],[.68,.24],[.78,.44],[.78,.88]]],[[[.22,.22],[.22,.88],[.24,.4],[.46,.2],[.72,.26],[.78,.48],[.78,.88]]]],o:[[[[.5,.16],[.24,.26],[.16,.5],[.24,.76],[.5,.86],[.76,.76],[.84,.5],[.76,.26],[.5,.16]]]],p:[[[[.24,.14],[.24,.94]],[[.24,.24],[.46,.14],[.72,.2],[.8,.38],[.7,.56],[.44,.6],[.24,.5]]]],q:[[[[.75,.26],[.48,.14],[.2,.28],[.22,.52],[.5,.6],[.75,.48]],[[.76,.16],[.76,.94]]]],r:[[[[.3,.22],[.3,.88]],[[.3,.44],[.46,.24],[.68,.2],[.78,.28]]]],s:[[[[.74,.26],[.54,.16],[.28,.22],[.24,.38],[.48,.5],[.74,.6],[.72,.78],[.46,.86],[.24,.78]]]],t:[[[[.46,.1],[.46,.84],[.62,.9],[.74,.84]],[[.22,.36],[.74,.36]]],[[[.5,.1],[.5,.9]],[[.22,.36],[.78,.36]]]],u:[[[[.22,.2],[.22,.66],[.34,.84],[.56,.84],[.76,.64]],[[.78,.2],[.78,.86]]],[[[.22,.2],[.22,.68],[.38,.86],[.62,.86],[.78,.68],[.78,.2]]]],v:[[[[.18,.2],[.5,.86],[.82,.2]]]],w:[[[[.1,.22],[.28,.86],[.5,.34],[.72,.86],[.9,.22]]]],x:[[[[.2,.2],[.8,.84]],[[.8,.2],[.2,.84]]]],y:[[[[.22,.18],[.5,.56]],[[.8,.18],[.34,.94]]],[[[.22,.18],[.24,.48],[.46,.58],[.74,.46]],[[.76,.18],[.76,.78],[.58,.94],[.3,.88]]]],z:[[[[.2,.22],[.8,.22],[.2,.84],[.82,.84]]]]},zt=null,Ot=null;function Vs(o){let e=[],t=0;for(let p of o){let m=0;for(let b=1;b<p.length;b++)m+=Math.hypot(p[b].x-p[b-1].x,p[b].y-p[b-1].y);e.push(m),t+=m}if(t<1e-4)return null;let s=[];for(let p=0;p<o.length;p++){let m=o[p];if(m.length===0)continue;let b=e[p],x=Math.max(m.length===1||b<1e-4?2:3,Math.round(b/t*32));if(m.length===1||b<1e-4){for(let G=0;G<x;G++)s.push({x:m[0].x,y:m[0].y,tx:0,ty:0});continue}let f=b/Math.max(1,x-1),_=0,v=0,D=m[0],A=m[1].x-m[0].x,E=m[1].y-m[0].y,T=Math.hypot(A,E)||1;s.push({x:m[0].x,y:m[0].y,tx:A/T,ty:E/T});let H=f;for(;s.length<48&&v<m.length-1;){let G=m[v+1],O=Math.hypot(G.x-D.x,G.y-D.y);if(O>1e-6&&_+O>=H){let R=(H-_)/O,W=D.x+(G.x-D.x)*R,X=D.y+(G.y-D.y)*R;s.push({x:W,y:X,tx:(G.x-D.x)/O,ty:(G.y-D.y)/O}),D={x:W,y:X},_=0,H=f}else _+=O,D=G,v++}}if(s.length<2)return null;let a=[];for(let p=0;p<32;p++){let m=Math.min(s.length-1,Math.floor(p*s.length/32));a.push({...s[m]})}let i=1/0,r=-1/0,n=1/0,l=-1/0;for(let p of a)p.x<i&&(i=p.x),p.x>r&&(r=p.x),p.y<n&&(n=p.y),p.y>l&&(l=p.y);let d=(i+r)/2,u=(n+l)/2,h=Math.max(r-i,l-n,1e-4)/2;for(let p of a)p.x=(p.x-d)/h,p.y=(p.y-u)/h;return a}function qa(o,e){let t=(a,i)=>{let r=0;for(let n=0;n<a.length;n++){let l=a[n],d=1/0;for(let u=0;u<i.length;u++){let h=i[u],p=l.x-h.x,m=l.y-h.y,b=Math.sqrt(p*p+m*m),f=(1-Math.abs(l.tx*h.tx+l.ty*h.ty))*.22,_=b+f;_<d&&(d=_)}r+=d}return r/a.length},s=.5*(t(o,e)+t(e,o));return Math.exp(-s*1.95)}function Ka(o){let e=new Float32Array(576);for(let r=0;r<24;r++)for(let n=0;n<24;n++){let l=0,d=0;for(let u=-1;u<=1;u++){let h=r+u;if(!(h<0||h>=24))for(let p=-1;p<=1;p++){let m=n+p;if(m<0||m>=24)continue;let b=p===0&&u===0?4:p===0||u===0?2:1;l+=o[h*24+m]*b,d+=b}}e[r*24+n]=l/d}let t=0;for(let r=0;r<e.length;r++)t+=e[r]*e[r];let s=new Float32Array(144),a=24/6;for(let r=1;r<23;r++)for(let n=1;n<23;n++){let l=e[r*24+(n+1)]-e[r*24+(n-1)],d=e[(r+1)*24+n]-e[(r-1)*24+n],u=Math.hypot(l,d);if(u<1e-4)continue;let h=Math.atan2(d,l);h<0&&(h+=Math.PI);let p=Math.min(3,Math.floor(h/Math.PI*4)),m=Math.min(5,Math.floor(n/a)),b=Math.min(5,Math.floor(r/a));s[(b*6+m)*4+p]+=u}let i=0;for(let r=0;r<s.length;r++)i+=s[r]*s[r];return{vec:e,norm:Math.sqrt(t)||1,hog:s,hogNorm:Math.sqrt(i)||1}}function qt(o){let e=o.getContext("2d");if(!e)return null;let t=o.width,s=o.height,a=e.getImageData(0,0,t,s).data,i=t,r=-1,n=s,l=-1;for(let A=0;A<s;A++)for(let E=0;E<t;E++)a[(A*t+E)*4+3]>24&&(E<i&&(i=E),E>r&&(r=E),A<n&&(n=A),A>l&&(l=A));if(r<i||l<n)return null;let d=Math.max(1,r-i+1),u=Math.max(1,l-n+1),h=20/Math.max(d,u),p=d*h,m=u*h,b=2+(20-p)/2,x=2+(20-m)/2,f=document.createElement("canvas");f.width=24,f.height=24;let _=f.getContext("2d");if(!_)return null;_.clearRect(0,0,24,24),_.drawImage(o,i,n,d,u,b,x,p,m);let v=_.getImageData(0,0,24,24).data,D=new Float32Array(576);for(let A=0;A<576;A++)D[A]=v[A*4+3]/255;return Ka(D)}function Ja(){if(zt&&Ot)return{bitmaps:zt,clouds:Ot};let o=[],e=[],t=typeof document<"u"?document.createElement("canvas"):null,s=t?t.getContext("2d"):null;t&&(t.width=96,t.height=96);let a=['400 66px "VarelaRound", "Hiragino Maru Gothic ProN", sans-serif',"400 66px Arial, Helvetica, sans-serif"];for(let i of Us){if(t&&s)for(let n of a){s.clearRect(0,0,t.width,t.height),s.fillStyle="#000",s.font=n,s.textAlign="center",s.textBaseline="middle",s.fillText(i,48,50);let l=qt(t);l&&o.push({char:i,feat:l})}let r=Oa[i]||[];for(let n of r){let l=n.map(u=>u.map(([h,p])=>({x:h,y:p}))),d=Vs(l);if(d&&e.push({char:i,cloud:d}),t&&s){s.clearRect(0,0,t.width,t.height),s.strokeStyle="#000",s.fillStyle="#000",s.lineWidth=7.5,s.lineCap="round",s.lineJoin="round";for(let h of n)if(h.length!==0){if(h.length===1){s.beginPath(),s.arc(14+h[0][0]*68,14+h[0][1]*68,3.8,0,Math.PI*2),s.fill();continue}s.beginPath(),s.moveTo(14+h[0][0]*68,14+h[0][1]*68);for(let p=1;p<h.length;p++)s.lineTo(14+h[p][0]*68,14+h[p][1]*68);s.stroke()}let u=qt(t);u&&o.push({char:i,feat:u})}}}return zt=o,Ot=e,{bitmaps:o,clouds:e}}function Js(o,e,t,s){let a=0;for(let i=0;i<o.length;i++)a+=o[i]*t[i];return a/(e*s)}function Ua(o,e,t){let s=1/0,a=-1/0,i=1/0,r=-1/0,n=0,l=[],d=[];for(let E of o){if(E.points.length===0)continue;let T=[],H=1/0,G=-1/0,O=0;for(let R=0;R<E.points.length;R++){let W=E.points[R].x*e,X=E.points[R].y*t;if(T.push({x:W,y:X}),W<s&&(s=W),W>a&&(a=W),X<i&&(i=X),X>r&&(r=X),X<H&&(H=X),X>G&&(G=X),R>0){let We=T[R-1],pe=Math.hypot(W-We.x,X-We.y);O+=pe,n+=pe}}l.push(T),d.push({minY:H,maxY:G,len:O})}if(!Number.isFinite(s)||n<12)return null;let u=Math.max(8,a-s),h=Math.max(8,r-i),p=u/h,m=!1;if(d.length>=2)for(let E=0;E<d.length;E++){let T=d[E];if(!(T.len<h*.35&&T.maxY-T.minY<h*.28))continue;if(d.some((O,R)=>R!==E&&O.minY>T.maxY-h*.04&&O.maxY-O.minY>h*.35)){m=!0;break}}let b=(i+r)/2,x=0,f=0,_=0,v=0;for(let E of l)for(let T of E){let H=(T.x-s)/u;T.y<=b?(x+=H,f++):(_+=H,v++)}let D=Vs(l),A=null;if(typeof document<"u"){let E=document.createElement("canvas");E.width=96,E.height=96;let T=E.getContext("2d");if(T){let H=72/Math.max(u,h),G=(96-u*H)/2,O=(96-h*H)/2;T.clearRect(0,0,96,96),T.strokeStyle="#000",T.fillStyle="#000",T.lineWidth=7.5,T.lineCap="round",T.lineJoin="round";for(let R of l)if(R.length!==0){if(R.length===1){T.beginPath(),T.arc(G+(R[0].x-s)*H,O+(R[0].y-i)*H,3.8,0,Math.PI*2),T.fill();continue}T.beginPath(),T.moveTo(G+(R[0].x-s)*H,O+(R[0].y-i)*H);for(let W=1;W<R.length;W++)T.lineTo(G+(R[W].x-s)*H,O+(R[W].y-i)*H);T.stroke()}A=qt(E)}}return!A&&!D?null:{feat:A,cloud:D,minY:i/t,maxY:r/t,aspectRatio:p,inkLength:n,hasTopDot:m,lowerMassCenterX:v>0?_/v:.5,upperMassCenterX:f>0?x/f:.5}}function Qs(o,e,t,s){let a=nt(o),{bitmaps:i,clouds:r}=Ja(),n=.43,l=.7,d=.89,u=l-n,h=a.map(()=>[]);for(let f of e){let _=Kt(f,a);_>=0&&_<h.length&&h[_].push(f)}let p=[];for(let f of a){let _=h[f.index],v=Ua(_,t,s);if(!v){p.push({slotIndex:f.index,expectedChar:f.expectedChar,recognizedChar:"",status:"empty",confidence:0,hintJa:`${f.index+1}文字目「${f.expectedChar}」がまだ書けていないよ`});continue}let D=v.minY<n-u*.26,A=v.maxY>l+(d-l)*.24,E=A?"descender":D?"ascender":"xheight",T=new Map;if(v.feat)for(let M of i){let ee=Js(v.feat.vec,v.feat.norm,M.feat.vec,M.feat.norm),te=Js(v.feat.hog,v.feat.hogNorm,M.feat.hog,M.feat.hogNorm),me=ee*.55+te*.45,V=T.get(M.char)??-1;me>V&&T.set(M.char,me)}let H=new Map;if(v.cloud)for(let M of r){let ee=qa(v.cloud,M.cloud),te=H.get(M.char)??-1;ee>te&&H.set(M.char,ee)}let G=new Map,O=Us.map(M=>{let ee=T.get(M),te=H.get(M),me=ee!==void 0&&te!==void 0?te*.52+ee*.48:te??ee??0;G.set(M,me);let V=me,gt=Ks(M);return M==="i"&&v.hasTopDot&&!A?V+=.08:M==="j"&&v.hasTopDot&&A?V+=.09:gt===E?V+=.065:gt==="ascender"&&E==="descender"||gt==="descender"&&E==="ascender"?V-=.13:V-=.045,v.hasTopDot&&ja.has(M)?V+=.05:!v.hasTopDot&&M==="i"&&(V-=.05),Ga.has(M)&&v.aspectRatio>1.05&&(V-=.09),za.has(M)&&v.aspectRatio<.65&&(V-=.09),M==="l"&&v.aspectRatio>.58&&(V-=.11),M==="b"&&v.lowerMassCenterX<.42&&(V-=.06),M==="d"&&v.lowerMassCenterX>.58&&(V-=.06),M==="p"&&v.upperMassCenterX<.42&&(V-=.06),M==="q"&&v.upperMassCenterX>.58&&(V-=.06),{char:M,score:V}}).sort((M,ee)=>ee.score-M.score),R=O[0],W=O[1],We=O.find(M=>M.char===f.expectedChar)?.score??0,pe=G.get(f.expectedChar)??0,sa=R.char===f.expectedChar&&pe>=.38,aa=W&&W.char===f.expectedChar&&pe>=.48&&R.score-We<=.05;if(sa||aa)p.push({slotIndex:f.index,expectedChar:f.expectedChar,recognizedChar:f.expectedChar,status:"ok",confidence:Math.min(1,Math.max(0,pe)),hintJa:"バッチリ！"});else{let M=(G.get(R.char)??0)>=.3?R.char:"?",ee=Ks(f.expectedChar),te="";ee==="ascender"&&!D?te="（上の線までのばしてみよう！）":ee==="descender"&&!A?te="（赤い線より下までのばしてみよう！）":f.expectedChar==="i"&&!v.hasTopDot&&(te="（上の点もわすれずに書こう！）");let me=M!=="?"&&M!==f.expectedChar?`${f.index+1}文字目が「${M}」に見えるよ。「${f.expectedChar}」に直してみよう！${te}`:`${f.index+1}文字目が読みとりにくいよ。「${f.expectedChar}」をていねいに書き直してみよう！${te}`;p.push({slotIndex:f.index,expectedChar:f.expectedChar,recognizedChar:M,status:"wrong",confidence:Math.min(1,Math.max(0,pe)),hintJa:me})}}let m=p.length>0&&p.every(f=>f.status==="ok"),b=p.map(f=>f.status==="empty"?"_":f.recognizedChar||"?").join(""),x="";if(m)x=`「${o.toLowerCase()}」大せいかい！ぜんぶの文字がきれいに書けたよ！`;else{let f=p.find(v=>v.status!=="ok"),_=p.filter(v=>v.status==="ok").length;_>0&&f?x=`あと少し！（${_}/${p.length}文字OK）${f.hintJa}`:f&&(x=f.hintJa)}return{allCorrect:m,recognizedWord:b,slots:p,summaryJa:x}}var lt=class{container=null;category="all";gradeBand="all";words=[];index=0;guideMode="answer";penColor="#2A2438";strokes=[];activeStroke=null;canvas=null;ctx=null;cheerMessage="";judgeResult=null;celebrateBurst=!1;combo=0;maxCombo=0;onStatsChanged;resizeHandler=null;constructor(e){this.onStatsChanged=e}refreshWordList(){let e=s=>/^[a-zA-Z\s]+$/.test(s.en)&&s.en.replace(/\s+/g,"").length<=14,t=Q(this.category,this.gradeBand).filter(e);t.length===0&&(t=z(this.category).filter(e)),t.length===0&&(t=z("all").filter(e)),this.words=t}mount(e){this.container=e,this.refreshWordList(),this.index=0,this.strokes=[],this.judgeResult=null,this.celebrateBurst=!1,this.combo=0,this.maxCombo=0,this.cheerMessage=y("writing").greeting,this.render(),this.resizeHandler=()=>this.setupCanvas(),window.addEventListener("resize",this.resizeHandler)}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.resizeHandler&&(window.removeEventListener("resize",this.resizeHandler),this.resizeHandler=null),this.container=null,this.canvas=null,this.ctx=null}getCurrentWord(){return this.words[this.index]||z("all")[0]}speakCurrent(e=0,t){let s=this.getCurrentWord(),a=t??this.container?.querySelector('[data-action="wr-speak"]');c.speakWord(s.en,{delayMs:e,triggerEl:a})}stepWord(e){this.words.length!==0&&(w.dismiss(),this.index=(this.index+e+this.words.length)%this.words.length,this.strokes=[],this.judgeResult=null,this.celebrateBurst=!1,this.cheerMessage=y("writing").greeting,c.playSfx("flip"),this.render(),this.speakCurrent(160))}clearSlot(e){let t=nt(this.getCurrentWord().en);this.strokes=this.strokes.filter(s=>Kt(s,t)!==e),this.judgeResult=null,this.celebrateBurst=!1,this.cheerMessage=`${e+1}文字目を消したよ！もう一度書いて「判定する」を押してね。`,c.playSfx("tap"),this.render()}runJudge(){let e=this.getCurrentWord(),t=this.canvas?.getBoundingClientRect(),s=Math.max(300,Math.round(t?.width||640)),a=Math.max(190,Math.round(t?.height||240)),i=Qs(e.en,this.strokes,s,a);if(this.judgeResult=i,this.cheerMessage=i.summaryJa,i.allCorrect){if(this.celebrateBurst=!0,this.combo+=1,this.maxCombo=Math.max(this.maxCombo,this.combo),P(e.id),B("writing",!0),K("writing",!1),this.onStatsChanged(this.combo),this.render(),this.combo>=2){let r=this.container?.querySelector(".writing-canvas-frame");k.trigger(this.combo,r)}w.show({badgeText:this.combo>=2?`★ ${this.combo}コンボ！PERFECT WRITING ★`:"★ PERFECT WRITING ★",title:"パーフェクト！全文字せいかい！",subtitle:`「${e.en}」（${e.ja}）を 4線にていねいに書けたよ！`,stats:this.combo>=2?[{label:"連続せいかい",value:`${this.combo}コンボ`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}]:void 0,primaryLabel:"つぎの単語へ ▶",secondaryLabel:"とじる",onPrimary:()=>this.stepWord(1)}),this.speakCurrent(1150)}else this.combo=0,this.celebrateBurst=!1,B("writing",!1),this.onStatsChanged(0),c.playSfx("wrong"),this.render()}renderJudgeFeedback(){if(!this.judgeResult)return`
        <div class="writing-judge-idle">
          1文字ずつ枠の中に書いたら、<strong>「判定する」</strong>ボタンでチェックしよう！
        </div>
      `;let e=this.judgeResult;return`
      <div class="writing-judge-panel ${e.allCorrect?"is-all-ok":"is-needs-fix"}">
        <div class="writing-judge-banner">
          <span class="writing-judge-badge">${e.allCorrect?"★ せいかい！":"チェック結果"}</span>
          <span class="writing-judge-summary">${g(e.summaryJa)}</span>
        </div>
        <div class="writing-slot-results">
          ${e.slots.map(t=>{let s=t.status==="ok"?"is-ok":t.status==="empty"?"is-empty":"is-wrong",a=t.status==="ok"?"○":t.status==="empty"?"未":`× (${g(t.recognizedChar||"?")})`;return`
                <div class="writing-slot-chip ${s}">
                  <span class="slot-chip-pos">${t.slotIndex+1}</span>
                  <strong class="slot-chip-char">${g(t.expectedChar)}</strong>
                  <span class="slot-chip-state">${a}</span>
                  ${t.status==="wrong"?`<button type="button" class="slot-clear-btn" data-action="wr-clear-slot" data-slot="${t.slotIndex}" title="この文字だけ消す">書き直す</button>`:""}
                </div>
              `}).join("")}
        </div>
      </div>
    `}render(){if(!this.container)return;let e=this.getCurrentWord(),t=y("writing");this.container.innerHTML=`
      <section class="mode-view writing-view">
        <div class="enc-grade-row">
          <span class="enc-mode-label">学年レベル：</span>
          <div class="segmented-control">
            ${U.map(s=>`<button type="button" class="seg-btn ${this.gradeBand===s?"is-active":""}" data-action="wr-grade" data-grade="${s}">${N[s]}</button>`).join("")}
          </div>
          <span class="enc-result-pill">対象：<strong class="enc-result-count">${this.words.length}語</strong></span>
        </div>

        <div class="category-strip">
          <button type="button" class="cat-chip ${this.category==="all"?"is-active":""}" data-action="wr-cat" data-cat="all">すべて</button>
          ${L.map(s=>`<button type="button" class="cat-chip ${this.category===s.id?"is-active":""}" data-action="wr-cat" data-cat="${s.id}" style="--chip-color:${s.color}; --chip-bg:${s.softBg}">${s.labelJa}</button>`).join("")}
        </div>

        <div class="writing-header-card">
          <div class="writing-word-info">
            <div class="writing-mini-art">${j(e.illustrationKey,e)}</div>
            <div class="writing-word-meta">
              <div class="writing-ja">${g(e.ja)} <span class="writing-counter">${this.index+1} / ${this.words.length}</span> ${J(this.combo)}</div>
              <div class="writing-en-sub">${this.guideMode==="hidden"?"（自分で思い出して書いてみよう！）":g(e.en)}</div>
            </div>
            <button type="button" class="btn-speak-large" data-action="wr-speak">
              ${I}
              <span>発音を聴く</span>
            </button>
          </div>
          <div class="writing-guide-cheer">
            <img class="prompt-char" src="${t.image}" alt="${t.nameJa}" />
            <span class="writing-cheer-text">${g(this.cheerMessage)}</span>
          </div>
        </div>

        <div class="writing-tools-bar">
          <div class="writing-tool-group">
            <span class="tool-label">お手本：</span>
            <div class="segmented-control">
              <button type="button" class="seg-btn ${this.guideMode==="answer"?"is-active":""}" data-action="wr-guide" data-mode="answer">うすく表示</button>
              <button type="button" class="seg-btn ${this.guideMode==="hint"?"is-active":""}" data-action="wr-guide" data-mode="hint">ヒント</button>
              <button type="button" class="seg-btn ${this.guideMode==="hidden"?"is-active":""}" data-action="wr-guide" data-mode="hidden">なし</button>
            </div>
          </div>

          <div class="writing-tool-group">
            <span class="tool-label">ペン：</span>
            <button type="button" class="pen-swatch ${this.penColor==="#2A2438"?"is-active":""}" data-action="wr-color" data-color="#2A2438" style="background:#2A2438" aria-label="えんぴつ黒"></button>
            <button type="button" class="pen-swatch ${this.penColor==="#1D4ED8"?"is-active":""}" data-action="wr-color" data-color="#1D4ED8" style="background:#1D4ED8" aria-label="あおペン"></button>
            <button type="button" class="pen-swatch ${this.penColor==="#DC2626"?"is-active":""}" data-action="wr-color" data-color="#DC2626" style="background:#DC2626" aria-label="あかペン"></button>
          </div>

          <div class="writing-tool-group">
            <button type="button" class="btn-secondary btn-sm" data-action="wr-random">ランダム</button>
            <button type="button" class="btn-secondary btn-sm" data-action="wr-undo">もどす</button>
            <button type="button" class="btn-secondary btn-sm" data-action="wr-clear">ぜんぶ消す</button>
          </div>
        </div>

        <div class="writing-canvas-frame ${this.celebrateBurst?"is-celebrating":""}">
          <canvas class="writing-canvas" aria-label="4線書き取り練習キャンバス"></canvas>
        </div>

        ${this.renderJudgeFeedback()}

        <div class="writing-footer-bar">
          <button type="button" class="btn-secondary" data-action="wr-prev">◀ まえの単語</button>
          <div class="writing-footer-center">
            <button type="button" class="btn-accent btn-lg" data-action="wr-judge">判定する ✓</button>
            ${this.celebrateBurst?'<button type="button" class="btn-primary btn-lg" data-action="wr-next">つぎの単語へ ▶</button>':'<button type="button" class="btn-primary" data-action="wr-done">できた！つぎへ ★</button>'}
          </div>
          <button type="button" class="btn-secondary" data-action="wr-next">つぎの単語 ▶</button>
        </div>
      </section>
    `,this.bindEvents(),this.setupCanvas()}setupCanvas(){if(!this.container)return;let e=this.container.querySelector(".writing-canvas");if(!e)return;this.canvas=e;let t=e.getBoundingClientRect(),s=Math.min(window.devicePixelRatio||1,2),a=Math.max(300,Math.round(t.width)),i=Math.max(190,Math.round(t.height));e.width=Math.round(a*s),e.height=Math.round(i*s);let r=e.getContext("2d");r&&(r.setTransform(s,0,0,s,0,0),this.ctx=r,this.bindCanvasPointer(e),this.redrawCanvas())}bindCanvasPointer(e){let t=a=>{let i=e.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(a.clientX-i.left)/i.width)),y:Math.max(0,Math.min(1,(a.clientY-i.top)/i.height))}};e.onpointerdown=a=>{a.preventDefault(),e.setPointerCapture?.(a.pointerId);let i=t(a);this.judgeResult&&(this.judgeResult=null,this.celebrateBurst=!1),this.activeStroke={color:this.penColor,width:5.5,points:[i]},this.strokes.push(this.activeStroke),this.redrawCanvas()},e.onpointermove=a=>{if(!this.activeStroke)return;a.preventDefault();let i=t(a);this.activeStroke.points.push(i),this.redrawCanvas()};let s=()=>{this.activeStroke=null};e.onpointerup=s,e.onpointercancel=s}redrawCanvas(){if(!this.canvas||!this.ctx)return;let e=this.ctx,t=this.canvas.getBoundingClientRect(),s=Math.max(300,Math.round(t.width)),a=Math.max(190,Math.round(t.height));e.clearRect(0,0,s,a),e.fillStyle="#FFFFFF",e.fillRect(0,0,s,a);let i=a*.18,r=a*.43,n=a*.7,l=a*.89;e.fillStyle="#F8FAFC",e.fillRect(16,r,s-32,n-r);let d=this.getCurrentWord().en.toLowerCase(),u=nt(d);for(let h of u){let p=h.x0*s,m=(h.x1-h.x0)*s,b=this.judgeResult?.slots[h.index];if(b&&(b.status==="ok"?(e.fillStyle="rgba(34, 197, 94, 0.10)",e.fillRect(p,i-12,m,l-i+20)):b.status==="wrong"?(e.fillStyle="rgba(239, 68, 68, 0.11)",e.fillRect(p,i-12,m,l-i+20)):(e.fillStyle="rgba(245, 158, 11, 0.10)",e.fillRect(p,i-12,m,l-i+20))),e.save(),e.strokeStyle=b?b.status==="ok"?"rgba(22, 163, 74, 0.45)":b.status==="wrong"?"rgba(220, 38, 38, 0.55)":"rgba(217, 119, 6, 0.5)":"rgba(148, 163, 184, 0.30)",e.lineWidth=b?1.6:1,e.setLineDash(b?[]:[4,4]),e.strokeRect(p+1,i-8,Math.max(4,m-2),l-i+14),e.restore(),b){e.save(),e.font='700 13px "Hiragino Maru Gothic ProN", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle=b.status==="ok"?"#15803D":b.status==="wrong"?"#DC2626":"#D97706";let x=b.status==="ok"?"○":b.status==="wrong"?"×":"？";e.fillText(x,h.centerX*s,Math.max(10,i-16)),e.restore()}}if(e.strokeStyle="#94A3B8",e.lineWidth=1.5,e.setLineDash([]),e.beginPath(),e.moveTo(16,i),e.lineTo(s-16,i),e.stroke(),e.strokeStyle="#94A3B8",e.lineWidth=1.5,e.setLineDash([7,5]),e.beginPath(),e.moveTo(16,r),e.lineTo(s-16,r),e.stroke(),e.strokeStyle="#E05252",e.lineWidth=2.4,e.setLineDash([]),e.beginPath(),e.moveTo(16,n),e.lineTo(s-16,n),e.stroke(),e.strokeStyle="#CBD5E1",e.lineWidth=1.5,e.beginPath(),e.moveTo(16,l),e.lineTo(s-16,l),e.stroke(),this.guideMode!=="hidden"&&u.length>0){let h=(u[0].x1-u[0].x0)*s,p=Math.min(a*.49,h*.92);e.font=`400 ${Math.round(p)}px "VarelaRound", "Hiragino Maru Gothic ProN", sans-serif`,e.textAlign="center",e.textBaseline="alphabetic";for(let m of u){let b=this.guideMode==="answer"||m.index===0;e.fillStyle=b?"rgba(100, 116, 139, 0.22)":"rgba(148, 163, 184, 0.16)",e.fillText(b?m.expectedChar:"_",m.centerX*s,n)}}e.lineCap="round",e.lineJoin="round";for(let h of this.strokes){if(h.points.length===0)continue;if(e.strokeStyle=h.color,e.fillStyle=h.color,e.lineWidth=h.width,h.points.length===1){let m=h.points[0];e.beginPath(),e.arc(m.x*s,m.y*a,h.width*.5,0,Math.PI*2),e.fill();continue}e.beginPath(),e.moveTo(h.points[0].x*s,h.points[0].y*a);for(let m=1;m<h.points.length-1;m++){let b=h.points[m],x=h.points[m+1],f=(b.x+x.x)/2*s,_=(b.y+x.y)/2*a;e.quadraticCurveTo(b.x*s,b.y*a,f,_)}let p=h.points[h.points.length-1];e.lineTo(p.x*s,p.y*a),e.stroke()}}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target?.closest("[data-action]");if(!t)return;let s=t.dataset.action;if(s==="wr-grade")this.gradeBand=t.dataset.grade||"all",this.refreshWordList(),this.index=0,this.strokes=[],this.judgeResult=null,this.celebrateBurst=!1,c.playSfx("tap"),this.render();else if(s==="wr-cat")this.category=t.dataset.cat||"all",this.refreshWordList(),this.index=0,this.strokes=[],this.judgeResult=null,this.celebrateBurst=!1,c.playSfx("tap"),this.render();else if(s==="wr-speak")this.speakCurrent(0,t);else if(s==="wr-guide")this.guideMode=t.dataset.mode||"answer",c.playSfx("tap"),this.render();else if(s==="wr-color")this.penColor=t.dataset.color||"#2A2438",c.playSfx("tap"),this.render();else if(s==="wr-random"){if(this.words.length>1){let a=Math.floor(Math.random()*this.words.length);a===this.index&&(a=(a+1)%this.words.length),this.index=a,this.strokes=[],this.judgeResult=null,this.celebrateBurst=!1,this.cheerMessage=y("writing").greeting,c.playSfx("flip"),this.render(),this.speakCurrent(160)}}else if(s==="wr-undo")this.strokes.pop(),this.judgeResult=null,this.celebrateBurst=!1,c.playSfx("tap"),this.render();else if(s==="wr-clear")this.strokes=[],this.judgeResult=null,this.celebrateBurst=!1,c.playSfx("tap"),this.render();else if(s==="wr-clear-slot"){let a=Number(t.dataset.slot);Number.isFinite(a)&&this.clearSlot(a)}else if(s==="wr-judge")this.runJudge();else if(s==="wr-prev")this.stepWord(-1);else if(s==="wr-next")this.stepWord(1);else if(s==="wr-done"){let a=this.getCurrentWord();P(a.id),this.onStatsChanged();let i=y("writing");this.cheerMessage=i.cheerCorrect[this.index%i.cheerCorrect.length],c.playSfx("correct"),this.stepWord(1)}})}};function Jt(o){let e=Math.max(0,Math.floor(o));if(e<60)return`${e}びょう`;let t=Math.floor(e/3600),s=Math.floor(e%3600/60),a=e%60;return t>0?s>0?`${t}じかん ${s}ふん`:`${t}じかん`:s<10&&a>0?`${s}ふん ${a}びょう`:`${s}ふん`}function Zs(o){let e=new Set(o);return L.map(t=>{let s=z(t.id),a=0;for(let n of s)e.has(n.id)&&(a+=1);let i=s.length,r=i>0?Math.round(a/i*100):0;return{id:t.id,labelJa:t.labelJa,color:t.color,softBg:t.softBg,iconSvg:t.iconSvg,studied:a,total:i,percent:r}})}function Ut(o){let e=o.studiedWordIds.length,t=o.studyRecord,s=o.dailyStamps,a=Math.max(s.bestStreak,s.currentStreak),i=Ee(t),n=Zs(o.studiedWordIds).filter(d=>d.total>0&&d.studied>=d.total).length,l=Math.floor(t.totalStudySeconds/60);return[{id:"first_step",icon:"🌱",title:"初めの一歩",desc:"はじめて英単語を1語まなんだ",unlocked:e>=1,progressText:e>=1?"ゲット！":"あと1語",accent:"#15803D",softBg:"#DCFCE7"},{id:"words_10",icon:"📘",title:"たんごチャレンジャー",desc:"英単語を10語おぼえた",unlocked:e>=10,progressText:e>=10?"ゲット！":`あと${10-e}語`,accent:"#2563EB",softBg:"#DBEAFE"},{id:"words_50",icon:"🌟",title:"単語マスター50",desc:"英単語を50語おぼえた",unlocked:e>=50,progressText:e>=50?"ゲット！":`あと${50-e}語`,accent:"#D97706",softBg:"#FEF3C7"},{id:"words_100",icon:"🏆",title:"100語達成",desc:"英単語を100語おぼえた",unlocked:e>=100,progressText:e>=100?"ゲット！":`あと${100-e}語`,accent:"#EA580C",softBg:"#FFEDD5"},{id:"words_300",icon:"👑",title:"単語はかせ300",desc:"英単語を300語おぼえた",unlocked:e>=300,progressText:e>=300?"ゲット！":`あと${300-e}語`,accent:"#7C3AED",softBg:"#EDE9FE"},{id:"streak_3",icon:"🔥",title:"3日連続ログイン",desc:"3日れんぞくでスタンプをゲット",unlocked:a>=3,progressText:a>=3?"ゲット！":`あと${3-a}日`,accent:"#DC2626",softBg:"#FEE2E2"},{id:"streak_7",icon:"🌈",title:"7日連続ログイン",desc:"7日れんぞくでスタンプをゲット",unlocked:a>=7,progressText:a>=7?"ゲット！":`あと${7-a}日`,accent:"#DB2777",softBg:"#FCE7F3"},{id:"perfect_clear",icon:"✨",title:"ノーミス達成",desc:"ミニゲームを1回もまちがえずにクリア",unlocked:t.perfectClears>=1,progressText:t.perfectClears>=1?`${t.perfectClears}かい達成！`:"あと1かい",accent:"#0D9488",softBg:"#CCFBF1"},{id:"accuracy_80",icon:"🎯",title:"せいかい名人",desc:"10もん以上といて正答率80%いじょう",unlocked:t.totalAnswers>=10&&i!==null&&i>=80,progressText:t.totalAnswers>=10&&i!==null&&i>=80?`正答率 ${i}%！`:t.totalAnswers<10?`あと${10-t.totalAnswers}もん`:`いま ${i??0}%`,accent:"#0369A1",softBg:"#E0F2FE"},{id:"study_10min",icon:"⏰",title:"コツコツ10分学習",desc:"ごうけい10ぷん以上べんきょうした",unlocked:t.totalStudySeconds>=600,progressText:t.totalStudySeconds>=600?"ゲット！":`あと${Math.max(1,10-l)}ふん`,accent:"#4338CA",softBg:"#E0E7FF"},{id:"games_5",icon:"🎮",title:"ミニゲーム好き",desc:"ミニゲームを5かいクリアした",unlocked:t.gamesCompleted>=5,progressText:t.gamesCompleted>=5?`${t.gamesCompleted}かいクリア！`:`あと${5-t.gamesCompleted}かい`,accent:"#BE123C",softBg:"#FFE4E6"},{id:"cat_complete",icon:"📚",title:"カテゴリ制覇",desc:"どれか1つのカテゴリをぜんぶおぼえた",unlocked:n>=1,progressText:n>=1?`${n}カテゴリ制覇！`:"あと1カテゴリ",accent:"#0F766E",softBg:"#E6F7F5"}]}function Va(o){let e=o.studiedWordIds.length;return e===0&&o.studyRecord.totalStudySeconds<10?"まずは カード図鑑 や ミニゲーム で たんごを 1つ まなんでみよう！":e>=100?`すごい！もう ${e}語も おぼえたね！ほんものの 英単語マスターだよ！`:e>=50?`すばらしい！${e}語を クリア！つぎは 100語をめざしてみよう！`:o.dailyStamps.currentStreak>=3?`${o.dailyStamps.currentStreak}日れんぞくログイン中！コツコツつづけていて えらいね！`:"これまでに がんばった きろくが まとまっているよ！バッジあつめも たのしもう！"}var ct=class{container=null;callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.render()}unmount(){this.container&&(this.container.onclick=null),this.container=null}refresh(){this.container&&this.render()}renderMasteryRingSvg(e,t){let s=t>0?Math.min(100,e/t*100):0,a=48,i=2*Math.PI*a,r=i*(1-s/100),n=s>0&&s<1?s.toFixed(1):`${Math.round(s)}`;return`
      <div class="records-ring-wrap" aria-label="おぼえた単語のわりあい ${n}%">
        <svg class="records-ring-svg" viewBox="0 0 120 120" width="120" height="120">
          <defs>
            <linearGradient id="recordsRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#14B8A6" />
              <stop offset="100%" stop-color="#2563EB" />
            </linearGradient>
          </defs>
          <circle class="records-ring-bg" cx="60" cy="60" r="${a}" />
          <circle
            class="records-ring-fill"
            cx="60"
            cy="60"
            r="${a}"
            stroke="url(#recordsRingGrad)"
            stroke-dasharray="${i.toFixed(2)}"
            stroke-dashoffset="${r.toFixed(2)}"
          />
        </svg>
        <div class="records-ring-center">
          <strong class="records-ring-pct">${n}%</strong>
          <span class="records-ring-sub">${e} / ${t}</span>
        </div>
      </div>
    `}render(){if(!this.container)return;let e=S(),t=e.studyRecord,s=e.dailyStamps,a=y("records"),i=e.studiedWordIds.length,r=$.length,n=Ee(t),l=Ut(e),d=l.filter(m=>m.unlocked).length,u=Zs(e.studiedWordIds),h=u.filter(m=>m.total>0&&m.studied>=m.total).length,p=[{id:"lesson",label:"ステップレッスン",icon:"🌟",bestText:e.lessonTotalXp>0?`Lv.${Math.floor(e.lessonTotalXp/100)+1}（${e.lessonTotalXp} XP）`:"まだきろくなし",clearCount:Math.max(t.modeClears.lesson||0,e.lessonCompletedCount||0),accent:"#16A34A",softBg:"#DCFCE7"},{id:"flashcard",label:"暗記カードテスト",icon:"🗂️",bestText:e.flashcardBestKnown>0?`さいこう ${e.flashcardBestKnown}まい`:"まだきろくなし",clearCount:t.modeClears.flashcard,accent:"#7C3AED",softBg:"#F3E8FF"},{id:"listening",label:"リスニング",icon:"🎧",bestText:e.listeningBestScore>0?`ベスト ${e.listeningBestScore}てん`:"まだきろくなし",clearCount:t.modeClears.listening,accent:"#0D9488",softBg:"#CCFBF1"},{id:"timeattack",label:"タイムアタック",icon:"⚡",bestText:e.timeAttackBestScore>0?`1位 ${e.timeAttackBestScore.toLocaleString()}てん`:"まだきろくなし",clearCount:t.modeClears.timeattack,accent:"#BE123C",softBg:"#FFE4E6"},{id:"karuta",label:"英語かるた",icon:"🃏",bestText:e.karutaBestCards>0?`ベスト ${e.karutaBestCards}まい`:"まだきろくなし",clearCount:t.modeClears.karuta,accent:"#EA580C",softBg:"#FFF1E6"},{id:"memory",label:"神経衰弱",icon:"🧩",bestText:e.memoryBestTurns6!==null?`6ペア ${e.memoryBestTurns6}手`:e.memoryBestTurns4!==null?`4ペア ${e.memoryBestTurns4}手`:"まだきろくなし",clearCount:t.modeClears.memory,accent:"#B45309",softBg:"#FEF7E0"},{id:"spell",label:"スペル",icon:"🔤",bestText:e.spellBestStreak>0?`連続 ${e.spellBestStreak}もん`:"まだきろくなし",clearCount:t.modeClears.spell,accent:"#1D4ED8",softBg:"#EBF3FF"},{id:"wordpuzzle",label:"ワードパズル",icon:"🔠",bestText:e.wordPuzzleBestScore>0?`ベスト ${e.wordPuzzleBestScore}てん`:"まだきろくなし",clearCount:t.modeClears.wordpuzzle,accent:"#15803D",softBg:"#DCFCE7"},{id:"writing",label:"書く練習",icon:"✏️",bestText:t.modeClears.writing>0?`${t.modeClears.writing}語 せいかい`:"4線なぞり練習",clearCount:t.modeClears.writing,accent:"#4338CA",softBg:"#EEF0FF"}];this.container.innerHTML=`
      <section class="mode-view records-view">
        <div class="records-hero-card">
          <div class="records-hero-left">
            <img class="records-hero-char" src="${a.image}" alt="${a.nameJa}" />
            <div class="records-hero-text">
              <div class="records-kicker">MY STUDY RECORD</div>
              <h2 class="records-title">📊 学習のきろく</h2>
              <p class="records-desc">${g(Va(e))}</p>
              <div class="records-hero-actions">
                <button type="button" class="btn-secondary btn-sm" data-rec-action="open-mode" data-mode="stickerbook">📒 ごほうび帳</button>
                <button type="button" class="btn-secondary btn-sm" data-rec-action="open-stamp">📅 スタンプカード</button>
                <button type="button" class="btn-primary btn-sm" data-rec-action="open-mode" data-mode="encyclopedia">📚 カード図鑑でまなぶ</button>
              </div>
            </div>
          </div>
          ${this.renderMasteryRingSvg(i,r)}
        </div>

        <div class="records-kpi-grid" aria-label="学習のまとめ">
          <div class="records-kpi-card is-words">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">📖</span>
              <span class="records-kpi-label">おぼえた単語</span>
            </div>
            <strong class="records-kpi-val">${i}<span class="records-kpi-unit"> / ${r}語</span></strong>
            <span class="records-kpi-sub">図鑑・ミニゲームで学んだ数</span>
          </div>

          <div class="records-kpi-card is-time">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">⏱️</span>
              <span class="records-kpi-label">学習時間</span>
            </div>
            <strong class="records-kpi-val">${g(Jt(t.totalStudySeconds))}</strong>
            <span class="records-kpi-sub">これまでのごうけい時間</span>
          </div>

          <div class="records-kpi-card is-accuracy">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">🎯</span>
              <span class="records-kpi-label">正答率</span>
            </div>
            <strong class="records-kpi-val">${n!==null?`${n}%`:"--%"}</strong>
            <span class="records-kpi-sub">${t.totalAnswers>0?`せいかい ${t.correctAnswers} / ${t.totalAnswers}もん`:"ミニゲームであそぶとわかるよ"}</span>
          </div>

          <div class="records-kpi-card is-streak">
            <div class="records-kpi-head">
              <span class="records-kpi-icon" aria-hidden="true">🔥</span>
              <span class="records-kpi-label">連続ログイン</span>
            </div>
            <strong class="records-kpi-val">${s.currentStreak}<span class="records-kpi-unit">日</span></strong>
            <span class="records-kpi-sub">さいこう ${s.bestStreak}日・スタンプ ${s.totalStamps}こ</span>
          </div>
        </div>

        <div class="records-section-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">🏅 ごほうびバッジ</h3>
              <p class="records-section-sub">たんごをおぼえたり、ミニゲームをクリアしてバッジを集めよう！</p>
            </div>
            <span class="records-count-pill">${d} / ${l.length} ゲット</span>
          </div>

          <div class="records-badge-grid" role="list" aria-label="ごほうびバッジ一覧">
            ${l.map(m=>`
                  <div
                    class="records-badge-card ${m.unlocked?"is-unlocked":"is-locked"}"
                    role="listitem"
                    style="--badge-accent:${m.accent}; --badge-bg:${m.softBg}"
                  >
                    <div class="records-badge-emblem">
                      <span class="records-badge-icon" aria-hidden="true">${m.icon}</span>
                      ${m.unlocked?"":'<span class="records-badge-lock" aria-label="未獲得">🔒</span>'}
                    </div>
                    <div class="records-badge-info">
                      <strong class="records-badge-name">${g(m.title)}</strong>
                      <span class="records-badge-desc">${g(m.desc)}</span>
                    </div>
                    <span class="records-badge-status ${m.unlocked?"is-done":""}">${g(m.progressText)}</span>
                  </div>
                `).join("")}
          </div>
        </div>

        <div class="records-section-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">📚 カテゴリ別マスター度</h3>
              <p class="records-section-sub">全${L.length}カテゴリの学習すすみぐあい（コンプリート ${h}/${L.length}）</p>
            </div>
            <span class="records-count-pill">全 ${r}語</span>
          </div>

          <div class="records-cat-grid" role="list" aria-label="カテゴリ別マスター度">
            ${u.map(m=>`
                  <div class="records-cat-row ${m.percent===100?"is-complete":""}" role="listitem" style="--cat-color:${m.color}; --cat-bg:${m.softBg}">
                    <div class="records-cat-top">
                      <div class="records-cat-name-wrap">
                        <span class="records-cat-icon">${m.iconSvg}</span>
                        <strong class="records-cat-name">${g(m.labelJa)}</strong>
                        ${m.percent===100?'<span class="records-cat-crown">👑</span>':""}
                      </div>
                      <div class="records-cat-nums">
                        <strong>${m.studied} / ${m.total}</strong>
                        <span>(${m.percent}%)</span>
                      </div>
                    </div>
                    <div class="records-cat-bar-track" role="progressbar" aria-valuenow="${m.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${g(m.labelJa)}の進捗">
                      <div class="records-cat-bar-fill" style="width:${m.percent}%"></div>
                    </div>
                  </div>
                `).join("")}
          </div>
        </div>

        <div class="records-section-card">
          <div class="records-section-head">
            <div>
              <h3 class="records-section-title">🎮 ミニゲーム別きろく</h3>
              <p class="records-section-sub">これまでのベストスコアとクリア回数（ノーミス達成：${t.perfectClears}かい）</p>
            </div>
            <span class="records-count-pill">合計 ${t.gamesCompleted}かいクリア</span>
          </div>

          <div class="records-mode-grid">
            ${p.map(m=>`
                  <button
                    type="button"
                    class="records-mode-card"
                    data-rec-action="open-mode"
                    data-mode="${m.id}"
                    style="--mode-accent:${m.accent}; --mode-bg:${m.softBg}"
                  >
                    <div class="records-mode-top">
                      <span class="records-mode-icon" aria-hidden="true">${m.icon}</span>
                      <strong>${g(m.label)}</strong>
                    </div>
                    <div class="records-mode-best">${g(m.bestText)}</div>
                    <div class="records-mode-foot">
                      <span>クリア ${m.clearCount}かい</span>
                      <span class="records-mode-go">あそぶ ▶</span>
                    </div>
                  </button>
                `).join("")}
          </div>
        </div>
      </section>
    `,this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let s=e.target?.closest("[data-rec-action]");if(!s)return;let a=s.dataset.recAction;if(a==="open-stamp")c.playSfx("tap"),this.callbacks.onOpenStampModal();else if(a==="open-mode"){let i=s.dataset.mode;i&&(c.playSfx("tap"),this.callbacks.onOpenMode(i))}})}};var Qa={karuta:"英語かるたへ",memory:"神経衰弱へ",spell:"スペルチャレンジへ",writing:"書く練習へ",listening:"リスニングへ",timeattack:"タイムアタックへ",flashcard:"暗記カードへ",encyclopedia:"カード図鑑へ",home:"ホームへ"};function Za(o,e){let t=e>0?Math.round(o/e*100):0;return o===0?"ミニゲームや カード図鑑で あそぶと キラキラのごほうびシールが もらえるよ！":o>=e?"ぜんぶの シールを コンプリート！キミは さいきょうの 英単語カードマスターだよ！":t>=75?`もう ${o}まいも あつまったよ！コンプリートまで あとすこし！`:t>=40?"すてきな ごほうび帳に なってきたね！つぎは どのシールを ねらおうかな？":`いま ${o}まいの シールを ゲット！タップすると くわしいきろくが みられるよ！`}var dt=class{container=null;callbacks;activeTab="minigames";detailStickerId=null;bouncingStickerId=null;bounceTimer=null;constructor(e){this.callbacks=e}mount(e){this.container=e;let t=Bs().unseenIds;if(t.length>0){let s=re(t[0]);s&&(this.activeTab=s.category)}this.detailStickerId=null,this.render()}unmount(){this.bounceTimer!==null&&(window.clearTimeout(this.bounceTimer),this.bounceTimer=null),At(),this.callbacks.onStickersRead(),this.container&&(this.container.onclick=null),this.container=null,this.detailStickerId=null}refresh(){this.container&&this.render()}onKeyDown(e){this.detailStickerId&&e.key==="Escape"&&(e.preventDefault(),c.playSfx("tap"),this.detailStickerId=null,this.render())}getTabStickers(e){return e==="all"?Y:Y.filter(t=>t.category===e)}getPageIndex(){return this.activeTab==="all"?-1:ae.findIndex(e=>e.id===this.activeTab)}renderDetailModal(){if(!this.detailStickerId)return"";let e=re(this.detailStickerId);if(!e)return"";let t=S(),s=t.rewardStickers.unlocked[e.id],a=!!s,i=e.evaluate(t),r=xe(e.category),n="★".repeat(e.rarity)+"☆".repeat(3-e.rarity),l=i.target>0?Math.min(100,Math.round(i.current/i.target*100)):0;return`
      <div class="modal-backdrop sticker-detail-backdrop" data-sb-action="close-detail">
        <div
          class="sticker-detail-modal ${a?"is-unlocked":"is-locked"}"
          role="dialog"
          aria-modal="true"
          aria-label="${g(e.title)}"
          style="--stk-accent:${r.accent}; --stk-bg:${r.softBg}"
        >
          <div class="sticker-detail-head">
            <span class="sticker-detail-cat">${r.icon} ${g(r.labelJa)}</span>
            <button type="button" class="icon-close-btn" data-sb-action="close-detail" aria-label="とじる">✕</button>
          </div>

          <div class="sticker-detail-stage">
            <button
              type="button"
              class="sticker-detail-art-btn ${this.bouncingStickerId===e.id?"is-bouncing":""}"
              data-sb-action="bounce-detail"
              aria-label="${a?"シールをぽよんと動かす":"未獲得シール"}"
            >
              <div class="sticker-detail-art-wrap" style="--sticker-tilt:${a?e.tiltDeg:0}deg">
                ${fe(e,a,146)}
              </div>
              ${a?'<span class="sticker-detail-tap-hint">タップでキラキラ ✨</span>':""}
            </button>
          </div>

          <div class="sticker-detail-rarity" aria-label="レア度 ${e.rarity}">${n}</div>
          <h3 class="sticker-detail-title">${g(e.title)}</h3>

          ${a?`
                <div class="sticker-detail-date">📅 獲得日：${g(s.unlockedAt)}</div>
                <p class="sticker-detail-comment">「${g(e.comment)}」</p>
                <div class="sticker-detail-cond-box is-done">
                  <span>✅ たっせい条件</span>
                  <strong>${g(e.hint)}</strong>
                </div>
              `:`
                <div class="sticker-detail-cond-box is-todo">
                  <span>🎯 ゲットするヒント</span>
                  <strong>${g(e.hint)}</strong>
                </div>
                <div class="sticker-detail-progress">
                  <div class="sticker-detail-progress-bar">
                    <div class="sticker-detail-progress-fill" style="width:${l}%"></div>
                  </div>
                  <span>${g(i.progressText)}</span>
                </div>
              `}

          <div class="sticker-detail-actions">
            ${!a&&e.targetMode?`<button type="button" class="btn-primary" data-sb-action="jump-mode" data-mode="${e.targetMode}">${g(Qa[e.targetMode]||"チャレンジする")} ▶</button>`:!a&&(e.id==="streak_3"||e.id==="streak_7")?'<button type="button" class="btn-primary" data-sb-action="open-stamp">📅 スタンプカードをみる</button>':""}
            <button type="button" class="btn-secondary" data-sb-action="close-detail">とじる</button>
          </div>
        </div>
      </div>
    `}render(){if(!this.container)return;let e=S(),t=e.rewardStickers,s=t.unlocked,a=new Set(t.unseenIds),i=Y.length,r=Object.keys(s).length,n=i>0?Math.round(r/i*100):0,l=y("stickerbook"),d=this.getTabStickers(this.activeTab),u=this.getPageIndex(),h=this.activeTab==="all"?null:xe(this.activeTab),m=Array.from({length:12},()=>'<span class="notebook-ring" aria-hidden="true"></span>').join("");this.container.innerHTML=`
      <section class="mode-view stickerbook-view">
        <div class="sb-hero-card">
          <div class="sb-hero-left">
            <img class="sb-hero-char" src="${l.image}" alt="${l.nameJa}" />
            <div class="sb-hero-text">
              <div class="sb-kicker">MY REWARD STICKER BOOK</div>
              <h2 class="sb-title">📒 ごほうび帳</h2>
              <p class="sb-desc">${g(Za(r,i))}</p>
            </div>
          </div>

          <div class="sb-progress-box">
            <div class="sb-progress-nums">
              <span class="sb-progress-label">あつめたシール</span>
              <strong>${r} <span>/ ${i} まい</span></strong>
            </div>
            <div class="sb-progress-track" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100" aria-label="コンプリート率 ${n}%">
              <div class="sb-progress-fill" style="width:${n}%"></div>
            </div>
            <div class="sb-progress-foot">
              <span>コンプリート率 <strong>${n}%</strong></span>
              <span>${r>=i?"👑 ぜんぶコンプリート！":`あと ${i-r} まい`}</span>
            </div>
          </div>
        </div>

        <div class="sb-tabs-bar" role="tablist" aria-label="ごほうび帳のページ">
          ${ae.map(b=>{let x=Y.filter(v=>v.category===b.id),f=x.filter(v=>!!s[v.id]).length,_=x.some(v=>a.has(v.id));return`
              <button
                type="button"
                class="sb-tab-btn ${this.activeTab===b.id?"is-active":""}"
                role="tab"
                aria-selected="${this.activeTab===b.id?"true":"false"}"
                data-sb-action="tab"
                data-tab="${b.id}"
                style="--tab-accent:${b.accent}; --tab-soft:${b.softBg}"
              >
                <span class="sb-tab-icon" aria-hidden="true">${b.icon}</span>
                <span class="sb-tab-label">${g(b.labelJa)}</span>
                <span class="sb-tab-count">${f}/${x.length}</span>
                ${_?'<span class="sb-tab-dot" aria-label="あたらしいシールあり"></span>':""}
              </button>
            `}).join("")}
          <button
            type="button"
            class="sb-tab-btn ${this.activeTab==="all"?"is-active":""}"
            role="tab"
            aria-selected="${this.activeTab==="all"?"true":"false"}"
            data-sb-action="tab"
            data-tab="all"
            style="--tab-accent:#0284C7; --tab-soft:#E0F2FE"
          >
            <span class="sb-tab-icon" aria-hidden="true">🌟</span>
            <span class="sb-tab-label">すべて</span>
            <span class="sb-tab-count">${r}/${i}</span>
          </button>
        </div>

        <div
          class="sb-notebook-shell"
          style="--page-accent:${h?.accent||"#0284C7"}; --page-tint:${h?.paperTint||"#FFFDF7"}"
        >
          <div class="sb-notebook-rings" aria-hidden="true">${m}</div>

          <div class="sb-notebook-page">
            <div class="sb-page-header">
              <div class="sb-page-heading">
                <span class="sb-page-pill">${h?`${h.icon} ${h.pageLabel}`:"🌟 ぜんページ"}</span>
                <h3>${h?g(h.labelJa):"すべての ごほうびシール"}</h3>
                <p>${h?g(h.subtitle):"これまでにゲットしたシールと、つぎの目標をまとめて確認できるよ！"}</p>
              </div>
              ${u>=0?`
                    <div class="sb-page-pager">
                      <button
                        type="button"
                        class="btn-secondary btn-sm"
                        data-sb-action="prev-page"
                        ${u<=0?"disabled":""}
                        aria-label="まえのページ"
                      >◀ まえ</button>
                      <span class="sb-page-num">${u+1} / ${ae.length}</span>
                      <button
                        type="button"
                        class="btn-secondary btn-sm"
                        data-sb-action="next-page"
                        ${u>=ae.length-1?"disabled":""}
                        aria-label="つぎのページ"
                      >つぎ ▶</button>
                    </div>
                  `:""}
            </div>

            <div class="sb-sticker-grid" role="list" aria-label="シール台紙">
              ${d.map(b=>{let x=s[b.id],f=!!x,_=a.has(b.id),v=b.evaluate(e),D="★".repeat(b.rarity);return`
                    <button
                      type="button"
                      class="sb-sticker-slot ${f?"is-unlocked":"is-locked"} ${_?"is-new":""} ${b.rarity===3&&f?"is-rare":""}"
                      role="listitem"
                      data-sb-action="inspect"
                      data-sticker-id="${b.id}"
                      style="--sticker-tilt:${f?b.tiltDeg:0}deg; --stk-border:${b.borderColor}; --stk-soft:${b.bgColor}"
                    >
                      ${_?'<span class="sb-new-ribbon">NEW!</span>':""}
                      ${f?`<span class="sb-rarity-stars" aria-hidden="true">${D}</span>`:""}
                      <div class="sb-sticker-art-frame">
                        ${fe(b,f,86)}
                      </div>
                      <strong class="sb-sticker-name">${g(b.title)}</strong>
                      ${f?`<span class="sb-sticker-date">${g(x.unlockedAt)}</span>`:`
                            <span class="sb-sticker-hint">${g(b.hint)}</span>
                            <span class="sb-sticker-progress-pill">${g(v.progressText)}</span>
                          `}
                    </button>
                  `}).join("")}
            </div>
          </div>
        </div>
      </section>
      ${this.renderDetailModal()}
    `,this.bindEvents()}bindEvents(){this.container&&(this.container.onclick=e=>{let t=e.target,s=t?.closest("[data-sb-action]");if(!s)return;let a=s.dataset.sbAction;if(a==="tab"){let i=s.dataset.tab;i&&i!==this.activeTab&&(c.playSfx("flip"),this.activeTab=i,this.render());return}if(a==="prev-page"){let i=this.getPageIndex();i>0&&(c.playSfx("flip"),this.activeTab=ae[i-1].id,this.render());return}if(a==="next-page"){let i=this.getPageIndex();i>=0&&i<ae.length-1&&(c.playSfx("flip"),this.activeTab=ae[i+1].id,this.render());return}if(a==="inspect"){let i=s.dataset.stickerId;if(!i)return;let r=!!S().rewardStickers.unlocked[i];r?(c.playSfx("sticker"),At([i]),this.callbacks.onStickersRead()):c.playSfx("tap"),this.detailStickerId=i,this.bouncingStickerId=r?i:null,this.render(),r&&(this.bounceTimer!==null&&window.clearTimeout(this.bounceTimer),this.bounceTimer=window.setTimeout(()=>{this.bouncingStickerId=null},600));return}if(a==="bounce-detail"){if(!this.detailStickerId)return;let i=!!S().rewardStickers.unlocked[this.detailStickerId];c.playSfx(i?"sticker":"tap");let r=this.container?.querySelector(".sticker-detail-art-btn");r&&(r.classList.remove("is-bouncing"),r.offsetWidth,r.classList.add("is-bouncing"));return}if(a==="close-detail"){if(s.classList.contains("modal-backdrop")&&t!==s)return;c.playSfx("tap"),this.detailStickerId=null,this.render();return}if(a==="jump-mode"){let i=s.dataset.mode;i&&(c.playSfx("tap"),this.detailStickerId=null,this.callbacks.onOpenMode(i));return}a==="open-stamp"&&(c.playSfx("tap"),this.detailStickerId=null,this.render(),this.callbacks.onOpenStampModal())})}};var Ya={listening:{id:"listening",icon:"🎧",label:"リスニング",instruction:"えいごの おとを きいて、あてはまる カードを えらぼう！",accent:"#0D9488",softBg:"#CCFBF1"},karuta:{id:"karuta",icon:"🃏",label:"かるた",instruction:"イラストと にほんごに あう えいたんごカードを とろう！",accent:"#EA580C",softBg:"#FFEDD5"},meaning:{id:"meaning",icon:"📖",label:"いみクイズ",instruction:"えいたんごを みて、ただしい いみの カードを えらぼう！",accent:"#7C3AED",softBg:"#F3E8FF"},spell:{id:"spell",icon:"🔤",label:"スペルパズル",instruction:"もじタイルを ならべて、えいたんごの つづりを つくろう！",accent:"#2563EB",softBg:"#DBEAFE"},trace:{id:"trace",icon:"✏️",label:"4線なぞり",instruction:"4せんの うえを ゆびや マウスで なぞって しあげよう！",accent:"#4338CA",softBg:"#E0E7FF"}},ht=100,ut=3,Xa=["listening","karuta","spell","trace"];function ne(o){let e=[...o];for(let t=e.length-1;t>0;t--){let s=Math.floor(Math.random()*(t+1)),a=e[t];e[t]=e[s],e[s]=a}return e}function ei(o){let e=ne(o),t=1/0;for(let s=0;s<120;s++){let a=ne(o),i=0,r=0;for(let l=1;l<a.length;l++)a[l].word.id===a[l-1].word.id&&(i+=1),a[l].type===a[l-1].type&&(r+=1);let n=i*100+r;if(n<t&&(t=n,e=a,n===0))break}return e}function we(o){return o.toLowerCase().replace(/[^a-z]/g,"")}function Ys(o){let e=we(o.en);return e.length>=2&&e.length<=8&&/^[a-zA-Z]+$/.test(o.en.trim())}function _e(o){let e=Math.max(0,Math.floor(o)),t=Math.floor(e/ht)+1,s=e%ht;return{level:t,currentXp:s,nextLevelXp:ht,percent:Math.round(s/ht*100)}}var pt=class{container=null;category="all";gradeBand="all";phase="ready";questions=[];coreWords=[];qIndex=0;answered=!1;lastWasCorrect=!1;pickedWordId=null;spellTiles=[];spellPickedIds=[];spellHintUsed=!1;traceStrokes=0;traceDrawing=!1;traceLastPt=null;traceCanvas=null;traceCtx=null;xpEarned=0;correctCount=0;mistakeCount=0;combo=0;maxCombo=0;prevLevel=1;leveledUp=!1;feedbackText="";feedbackType="neutral";callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.phase="ready",this.xpEarned=0,this.combo=0,this.maxCombo=0,this.callbacks.onStateChange(0,0,!1),this.render()}unmount(){c.stopSpeech(),w.dismiss(),k.clear(),this.traceCanvas=null,this.traceCtx=null,this.container=null}startImmediate(){this.container&&this.startLesson()}onKeyDown(e){if(this.phase!=="playing")return;let t=this.getCurrentQuestion();if(t){if(this.answered){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.nextQuestion());return}if(t.type==="listening"||t.type==="karuta"||t.type==="meaning")if(e.key>="1"&&e.key<="4"){let s=Number(e.key)-1,a=t.choices[s];if(a){e.preventDefault();let i=this.container?.querySelector(`[data-lesson-choice="${a.id}"]`);this.handleChoicePick(a.id,i)}}else e.key.toLowerCase()==="r"&&(e.preventDefault(),this.speakCurrent(0,.9));else if(t.type==="spell")if(e.key==="Backspace")e.preventDefault(),this.undoSpellLetter();else if(e.key==="Enter")e.preventDefault(),this.checkSpellAnswer();else{let s=e.key.toLowerCase();if(/^[a-z]$/.test(s)){let a=this.spellTiles.find(i=>!i.used&&i.char===s);a&&(e.preventDefault(),this.pickSpellTile(a.id))}}else t.type==="trace"&&e.key==="Enter"&&(e.preventDefault(),this.completeTraceStep())}}getCurrentQuestion(){return this.questions[this.qIndex]||null}getPool(){let e=Q(this.category,this.gradeBand);if(this.category==="all"){let t=e.filter(s=>s.category!=="alphabet");t.length>=8&&(e=t)}return e.length<6&&this.category!=="all"&&(e=Q(this.category,"all")),e.length<6&&(e=Q("all",this.gradeBand)),e.length<6&&(e=[...$]),e}buildChoices(e,t){let a=ne(t.filter(i=>i.id!==e.id&&i.en.toLowerCase()!==e.en.toLowerCase())).slice(0,3);if(a.length<3){let i=ne($.filter(r=>r.id!==e.id&&!a.some(n=>n.id===r.id)));a.push(...i.slice(0,3-a.length))}return ne([e,...a])}startLesson(){c.unlockAndStartBgm(),c.playSfx("tap"),w.dismiss(),k.clear();let e=this.getPool(),t=S(),s=new Set(t.studiedWordIds),a=e.filter(Ys),i=a.length>=ut?a:e,r=ne(i.filter(p=>!s.has(p.id))),n=ne(i.filter(p=>s.has(p.id))),l=ne($.filter(Ys)),d=[],u=[...r.slice(0,ut),...n,...r,...l,...$];for(let p of u){if(d.length>=ut)break;d.some(m=>m.id===p.id||m.en.toLowerCase()===p.en.toLowerCase())||d.push(p)}this.coreWords=d;let h=[];for(let p of d)for(let m of Xa){let b=m==="listening"||m==="karuta"||m==="meaning";h.push({type:m,word:p,choices:b?this.buildChoices(p,e):[]})}this.questions=ei(h),this.phase="playing",this.qIndex=0,this.xpEarned=0,this.correctCount=0,this.mistakeCount=0,this.combo=0,this.maxCombo=0,this.prevLevel=_e(t.lessonTotalXp||0).level,this.leveledUp=!1,this.prepareCurrentQuestion(),this.callbacks.onStateChange(this.xpEarned,this.combo,!1),this.render()}prepareCurrentQuestion(){let e=this.getCurrentQuestion();if(this.answered=!1,this.lastWasCorrect=!1,this.pickedWordId=null,this.spellTiles=[],this.spellPickedIds=[],this.spellHintUsed=!1,this.traceStrokes=0,this.traceDrawing=!1,this.traceLastPt=null,this.feedbackText="",this.feedbackType="neutral",!!e){if(e.type==="spell"){let t=we(e.word.en).split(""),s=ne(t.map((a,i)=>({id:i,char:a,used:!1})));t.length>2&&s.map(a=>a.char).join("")===t.join("")&&(s=[...s.slice(1),s[0]]),this.spellTiles=s}(e.type==="listening"||e.type==="karuta"||e.type==="trace")&&this.speakCurrent(220,.9)}}speakCurrent(e=0,t=.9){let s=this.getCurrentQuestion();s&&c.speakWord(s.word.en,{delayMs:e,rate:t})}awardCorrect(e,t,s=15){this.answered=!0,this.lastWasCorrect=!0,this.correctCount+=1,this.combo+=1,this.combo>this.maxCombo&&(this.maxCombo=this.combo),Fe(this.combo);let a=Math.min(10,Math.max(0,(this.combo-1)*2)),i=s+a;this.xpEarned+=i,P(e.id),B("lesson",!0);let r=y("lesson"),n=r.cheerCorrect[this.correctCount%r.cheerCorrect.length];this.feedbackType="good",this.feedbackText=`${n} ＋${i} XP`,c.playSfx(this.combo>=3?"combo":"correct"),t&&k.trigger(this.combo,t),c.speakWord(e.en,{delayMs:140,rate:.92}),this.callbacks.onStateChange(this.xpEarned,this.combo,!1),this.render()}handleChoicePick(e,t){if(this.answered||this.phase!=="playing")return;let s=this.getCurrentQuestion();s&&(this.pickedWordId=e,e===s.word.id?this.awardCorrect(s.word,t,15):(this.answered=!0,this.lastWasCorrect=!1,this.mistakeCount+=1,this.combo=0,P(s.word.id),B("lesson",!1),this.feedbackType="bad",this.feedbackText=`おしい！せいかいは「${s.word.en}（${s.word.ja}）」だよ。`,c.playSfx("wrong"),c.speakWord(s.word.en,{delayMs:260,rate:.85}),this.callbacks.onStateChange(this.xpEarned,this.combo,!1),this.render()))}pickSpellTile(e){if(this.answered)return;let t=this.spellTiles.find(i=>i.id===e&&!i.used);if(!t)return;t.used=!0,this.spellPickedIds.push(t.id),c.playSfx("tap");let s=this.getCurrentQuestion(),a=s?we(s.word.en).length:0;a>0&&this.spellPickedIds.length===a?this.checkSpellAnswer():this.render()}undoSpellLetter(){if(this.answered||this.spellPickedIds.length===0)return;let e=this.spellPickedIds.pop(),t=this.spellTiles.find(s=>s.id===e);t&&(t.used=!1),c.playSfx("tap"),this.render()}clearSpellLetters(){if(!this.answered){this.spellPickedIds=[];for(let e of this.spellTiles)e.used=!1;c.playSfx("tap"),this.render()}}applySpellHint(){if(this.answered)return;let e=this.getCurrentQuestion();if(!e)return;let t=we(e.word.en),s=this.spellPickedIds.map(n=>this.spellTiles.find(l=>l.id===n)?.char||"").join("");if(!t.startsWith(s)){this.spellPickedIds=[];for(let n of this.spellTiles)n.used=!1}let a=this.spellPickedIds.length;if(a>=t.length)return;let i=t[a],r=this.spellTiles.find(n=>!n.used&&n.char===i);r&&(this.spellHintUsed=!0,this.pickSpellTile(r.id))}checkSpellAnswer(){if(this.answered)return;let e=this.getCurrentQuestion();if(!e)return;let t=we(e.word.en),s=this.spellPickedIds.map(a=>this.spellTiles.find(i=>i.id===a)?.char||"").join("");if(s.length!==0)if(s===t){let a=this.container?.querySelector(".lesson-spell-answer");this.awardCorrect(e.word,a,this.spellHintUsed?12:20)}else{this.mistakeCount+=1,this.combo=0,B("lesson",!1),this.feedbackType="bad",this.feedbackText="つづりが ちょっと ちがうよ！もういちど ならべかえてみよう。",c.playSfx("wrong"),this.spellPickedIds=[];for(let a of this.spellTiles)a.used=!1;this.callbacks.onStateChange(this.xpEarned,this.combo,!1),this.render()}}revealSpellAnswer(){if(this.answered)return;let e=this.getCurrentQuestion();e&&(this.answered=!0,this.lastWasCorrect=!1,this.mistakeCount+=1,this.combo=0,P(e.word.id),B("lesson",!1),this.feedbackType="bad",this.feedbackText=`こたえは「${e.word.en}」だよ！つぎは きっとできるよ！`,c.playSfx("reveal"),c.speakWord(e.word.en,{delayMs:120,rate:.85}),this.callbacks.onStateChange(this.xpEarned,this.combo,!1),this.render())}completeTraceStep(){if(this.answered)return;let e=this.getCurrentQuestion();if(!e)return;let t=this.container?.querySelector('[data-lesson-action="trace-done"]');this.awardCorrect(e.word,t,20)}nextQuestion(){this.answered&&(c.playSfx("tap"),this.qIndex+1>=this.questions.length?this.finishLesson():(this.qIndex+=1,this.prepareCurrentQuestion(),this.render()))}finishLesson(){c.stopSpeech(),k.clear(),this.phase="result";let e=this.mistakeCount===0&&this.correctCount===this.questions.length,t=e?30:15;this.xpEarned+=t;let s=0;F(i=>{i.lessonCompletedCount=(i.lessonCompletedCount||0)+1,i.lessonTotalXp=(i.lessonTotalXp||0)+this.xpEarned,i.lessonBestCombo=Math.max(i.lessonBestCombo||0,this.maxCombo),s=i.lessonTotalXp});let a=_e(s).level;this.leveledUp=a>this.prevLevel,K("lesson",e),this.callbacks.onStateChange(this.xpEarned,this.combo,!0),this.render(),w.show({badgeText:e?"★ PERFECT LESSON ★":"★ LESSON CLEAR ★",title:this.leveledUp?`レベルアップ！Lv.${a} になったよ！`:e?"パーフェクト！ぜんもん せいかい！":"ステップレッスン クリア！",subtitle:`ターゲット${ut}単語を 4つの形で ぜんぶ（${this.questions.length}もん）やりきったね！＋${this.xpEarned} XP ゲット！`,stats:[{label:"せいかい",value:`${this.correctCount} / ${this.questions.length}`},{label:"かくとくXP",value:`+${this.xpEarned} XP`},{label:"最大コンボ",value:`${this.maxCombo}れんぞく`}],primaryLabel:"もう1レッスンやる！",secondaryLabel:"けっかをみる",onPrimary:()=>this.startLesson()})}render(){this.container&&(this.phase==="ready"?this.renderReady():this.phase==="playing"?this.renderPlaying():this.renderResult())}renderReady(){if(!this.container)return;let e=S(),t=y("lesson"),s=_e(e.lessonTotalXp||0),a=[`<option value="all" ${this.category==="all"?"selected":""}>おすすめミックス（全カテゴリ）</option>`,...L.map(i=>`<option value="${i.id}" ${this.category===i.id?"selected":""}>${g(i.labelJa)}</option>`)].join("");this.container.innerHTML=`
      <section class="mode-view lesson-view">
        <div class="lesson-ready-card">
          <div class="lesson-ready-head">
            <img class="lesson-ready-char" src="${t.image}" alt="${t.nameJa}" />
            <div class="lesson-ready-intro">
              <div class="lesson-kicker">STEP-UP LESSON</div>
              <h2 class="lesson-ready-title">🌟 ステップアップ・レッスン</h2>
              <p class="lesson-ready-desc">${g(t.greeting)}</p>
              <div class="lesson-level-box">
                <div class="lesson-level-row">
                  <span class="lesson-lv-badge">Lv.${s.level}</span>
                  <span class="lesson-lv-xp">ごうけい ${e.lessonTotalXp||0} XP ・ クリア ${e.lessonCompletedCount||0}かい</span>
                </div>
                <div class="lesson-xp-track">
                  <div class="lesson-xp-fill" style="width:${s.percent}%"></div>
                </div>
                <div class="lesson-xp-next">つぎのレベルまで あと ${s.nextLevelXp-s.currentXp} XP</div>
              </div>
            </div>
          </div>

          <div class="lesson-steps-preview">
            <div class="lesson-step-chip" style="--step-accent:#0D9488; --step-bg:#CCFBF1;">
              <span>🎧</span><strong>リスニング</strong><small>音をきいて選ぶ</small>
            </div>
            <div class="lesson-step-chip" style="--step-accent:#EA580C; --step-bg:#FFEDD5;">
              <span>🃏</span><strong>かるた</strong><small>意味から取る</small>
            </div>
            <div class="lesson-step-chip" style="--step-accent:#2563EB; --step-bg:#DBEAFE;">
              <span>🔤</span><strong>スペルパズル</strong><small>つづりを並べる</small>
            </div>
            <div class="lesson-step-chip" style="--step-accent:#4338CA; --step-bg:#E0E7FF;">
              <span>✏️</span><strong>4線なぞり</strong><small>書いて仕上げ！</small>
            </div>
          </div>

          <div class="lesson-setup-grid">
            <div class="lesson-setup-group">
              <label class="lesson-setup-label" for="lesson-cat-select">カテゴリ</label>
              <select id="lesson-cat-select" class="lesson-select" data-lesson-select="category">
                ${a}
              </select>
            </div>

            <div class="lesson-setup-group">
              <span class="lesson-setup-label">学年</span>
              <div class="lesson-pill-row">
                ${U.map(i=>`
                    <button type="button" class="lesson-pill-btn ${this.gradeBand===i?"is-active":""}" data-lesson-grade="${i}">
                      ${N[i]}
                    </button>
                  `).join("")}
              </div>
            </div>

            <div class="lesson-setup-group">
              <span class="lesson-setup-label">出題ルール</span>
              <div class="lesson-rule-badge">
                🎯 ランダム3単語 × 4形式 ＝ <strong>全12もん</strong>（ランダム順）
              </div>
            </div>
          </div>

          <div class="lesson-ready-actions">
            <button type="button" class="btn-lesson-start" data-lesson-action="start">
              🌟 レッスンをはじめる（全12もん）▶
            </button>
            <button type="button" class="btn-secondary" data-lesson-action="home">
              ホームへもどる
            </button>
          </div>
        </div>
      </section>
    `,this.bindReadyEvents()}bindReadyEvents(){if(!this.container)return;let e=this.container.querySelector('[data-lesson-select="category"]');e&&(e.onchange=()=>{this.category=e.value,c.playSfx("tap")}),this.container.onclick=t=>{let s=t.target,a=s?.closest("[data-lesson-grade]");if(a){this.gradeBand=a.dataset.lessonGrade||"all",c.playSfx("tap"),this.render();return}let i=s?.closest("[data-lesson-action]");if(!i)return;let r=i.dataset.lessonAction;r==="start"?this.startLesson():r==="home"&&(c.playSfx("tap"),this.callbacks.onExitHome())}}renderPlaying(){if(!this.container)return;let e=this.getCurrentQuestion();if(!e)return;let t=Ya[e.type],s=Math.round((this.qIndex+(this.answered?1:0))/this.questions.length*100),a="";e.type==="listening"?a=this.renderListeningBody(e):e.type==="karuta"?a=this.renderKarutaBody(e):e.type==="meaning"?a=this.renderMeaningBody(e):e.type==="spell"?a=this.renderSpellBody(e):e.type==="trace"&&(a=this.renderTraceBody(e));let i=this.answered?`
        <div class="lesson-feedback-bar ${this.feedbackType==="good"?"is-good":"is-bad"}">
          <div class="lesson-feedback-text">
            <span class="lesson-feedback-icon" aria-hidden="true">${this.feedbackType==="good"?"🎉":"💡"}</span>
            <span>${g(this.feedbackText)}</span>
          </div>
          <button type="button" class="btn-lesson-next" data-lesson-action="next">
            ${this.qIndex+1>=this.questions.length?"けっかをみる ▶":"つぎのもんだい ▶"}
          </button>
        </div>
      `:this.feedbackText?`<div class="lesson-hint-toast is-bad">${g(this.feedbackText)}</div>`:"";this.container.innerHTML=`
      <section class="mode-view lesson-view is-playing">
        <div class="lesson-hud">
          <button type="button" class="lesson-quit-btn" data-lesson-action="quit" aria-label="レッスンをやめる">✕ やめる</button>
          <div class="lesson-progress-wrap">
            <div class="lesson-progress-track">
              <div class="lesson-progress-fill" style="width:${s}%"></div>
            </div>
            <span class="lesson-progress-text">${this.qIndex+1} / ${this.questions.length}</span>
          </div>
          <div class="lesson-hud-badges">
            ${J(this.combo)}
            <span class="lesson-xp-pill">⭐ ${this.xpEarned} XP</span>
          </div>
        </div>

        <div class="lesson-step-banner" style="--step-accent:${t.accent}; --step-bg:${t.softBg};">
          <span class="lesson-step-tag">${t.icon} ${t.label}</span>
          <span class="lesson-step-instruction">${t.instruction}</span>
        </div>

        <div class="lesson-stage-card">
          ${a}
        </div>

        ${i}
      </section>
    `,this.bindPlayingEvents(),e.type==="trace"&&this.setupTraceCanvas(e.word)}renderListeningBody(e){return`
      <div class="lesson-prompt-row">
        <button type="button" class="lesson-speak-hero" data-lesson-action="speak-normal">
          ${I}
          <span>おとを きく</span>
        </button>
        <button type="button" class="lesson-speak-slow" data-lesson-action="speak-slow">
          🐢 ゆっくり
        </button>
      </div>
      <div class="lesson-choices-grid">
        ${e.choices.map((t,s)=>{let a=this.pickedWordId===t.id,i=t.id===e.word.id;return`
              <button type="button" class="lesson-choice-card ${this.answered?i?"is-correct":a?"is-wrong":"is-dim":""}" data-lesson-choice="${t.id}" ${this.answered?"disabled":""}>
                <span class="lesson-choice-num">${s+1}</span>
                <div class="lesson-choice-art">${j(t.illustrationKey,t)}</div>
                <div class="lesson-choice-ja">${g(t.ja)}</div>
                ${this.answered?`<div class="lesson-choice-en">${g(t.en)}</div>`:""}
              </button>
            `}).join("")}
      </div>
    `}renderKarutaBody(e){return`
      <div class="lesson-karuta-prompt">
        <div class="lesson-karuta-art">${j(e.word.illustrationKey,e.word)}</div>
        <div class="lesson-karuta-text">
          <div class="lesson-karuta-ja">${g(e.word.ja)}</div>
          <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
            ${I}
            <span>はつおんを きく</span>
          </button>
        </div>
      </div>
      <div class="lesson-choices-grid is-karuta">
        ${e.choices.map((t,s)=>{let a=this.pickedWordId===t.id,i=t.id===e.word.id;return`
              <button type="button" class="lesson-choice-card is-word-card ${this.answered?i?"is-correct":a?"is-wrong":"is-dim":""}" data-lesson-choice="${t.id}" ${this.answered?"disabled":""}>
                <span class="lesson-choice-num">${s+1}</span>
                <div class="lesson-fourline-box">${q({word:t.en,mode:"answer",compact:!0})}</div>
                ${this.answered?`<div class="lesson-choice-ja">${g(t.ja)}</div>`:""}
              </button>
            `}).join("")}
      </div>
    `}renderMeaningBody(e){return`
      <div class="lesson-meaning-prompt">
        <div class="lesson-meaning-fourline">${q({word:e.word.en,mode:"answer"})}</div>
        <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
          ${I}
          <span>はつおんを きく</span>
        </button>
      </div>
      <div class="lesson-choices-grid">
        ${e.choices.map((t,s)=>{let a=this.pickedWordId===t.id,i=t.id===e.word.id;return`
              <button type="button" class="lesson-choice-card ${this.answered?i?"is-correct":a?"is-wrong":"is-dim":""}" data-lesson-choice="${t.id}" ${this.answered?"disabled":""}>
                <span class="lesson-choice-num">${s+1}</span>
                <div class="lesson-choice-art">${j(t.illustrationKey,t)}</div>
                <div class="lesson-choice-ja">${g(t.ja)}</div>
              </button>
            `}).join("")}
      </div>
    `}renderSpellBody(e){let t=we(e.word.en),s=this.spellPickedIds.map(i=>this.spellTiles.find(r=>r.id===i)?.char||"").join(""),a=this.answered?e.word.en:s;return`
      <div class="lesson-spell-top">
        <div class="lesson-karuta-art">${j(e.word.illustrationKey,e.word)}</div>
        <div class="lesson-karuta-text">
          <div class="lesson-karuta-ja">${g(e.word.ja)}</div>
          <div class="lesson-spell-len">ぜんぶで ${t.length}もじ</div>
          <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
            ${I}
            <span>はつおんを きく</span>
          </button>
        </div>
      </div>

      <div class="lesson-spell-answer">
        <div class="lesson-spell-fourline">
          ${q({word:e.word.en,mode:"answer",customText:a,showPlaceholderSlots:this.answered?void 0:t.length})}
        </div>
        <div class="lesson-spell-slots">
          ${t.split("").map((i,r)=>{let n=this.answered?t[r]:s[r]||"";return`<span class="lesson-spell-slot ${n?"is-filled":""}">${g(n)}</span>`}).join("")}
        </div>
      </div>

      <div class="lesson-spell-tiles">
        ${this.spellTiles.map(i=>`
              <button type="button" class="lesson-letter-tile ${i.used?"is-used":""}" data-lesson-tile="${i.id}" ${i.used||this.answered?"disabled":""}>
                ${g(i.char)}
              </button>
            `).join("")}
      </div>

      ${this.answered?"":`
            <div class="lesson-spell-controls">
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="spell-undo">⌫ 1もじ消す</button>
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="spell-clear">やりなおす</button>
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="spell-hint">💡 ヒント</button>
              <button type="button" class="btn-ghost btn-sm" data-lesson-action="spell-reveal">こたえを見る</button>
            </div>
          `}
    `}renderTraceBody(e){return`
      <div class="lesson-trace-top">
        <div class="lesson-karuta-art">${j(e.word.illustrationKey,e.word)}</div>
        <div class="lesson-karuta-text">
          <div class="lesson-karuta-ja">${g(e.word.ja)}</div>
          <div class="lesson-trace-word">${g(e.word.en)}</div>
          <button type="button" class="btn-speak-mini" data-lesson-action="speak-normal">
            ${I}
            <span>はつおんを きく</span>
          </button>
        </div>
      </div>

      <div class="lesson-trace-pad-wrap">
        <canvas class="lesson-trace-canvas" width="640" height="200"></canvas>
      </div>

      ${this.answered?"":`
            <div class="lesson-trace-controls">
              <button type="button" class="btn-secondary btn-sm" data-lesson-action="trace-clear">けしゴム</button>
              <button type="button" class="btn-primary" data-lesson-action="trace-done">
                ✏️ かけたよ！（かんせい）
              </button>
            </div>
          `}
    `}setupTraceCanvas(e){if(!this.container)return;let t=this.container.querySelector(".lesson-trace-canvas");if(!t)return;let s=t.getContext("2d");if(!s)return;this.traceCanvas=t,this.traceCtx=s,this.drawTraceGuide(s,t.width,t.height,e.en);let a=r=>{let n=t.getBoundingClientRect();return{x:(r.clientX-n.left)/Math.max(1,n.width)*t.width,y:(r.clientY-n.top)/Math.max(1,n.height)*t.height}};t.onpointerdown=r=>{this.answered||(r.preventDefault(),t.setPointerCapture?.(r.pointerId),this.traceDrawing=!0,this.traceLastPt=a(r),this.traceStrokes+=1)},t.onpointermove=r=>{if(!this.traceDrawing||!this.traceLastPt||this.answered)return;r.preventDefault();let n=a(r);s.save(),s.strokeStyle="#2563EB",s.lineWidth=7,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(this.traceLastPt.x,this.traceLastPt.y),s.lineTo(n.x,n.y),s.stroke(),s.restore(),this.traceLastPt=n};let i=()=>{this.traceDrawing=!1,this.traceLastPt=null};t.onpointerup=i,t.onpointercancel=i}drawTraceGuide(e,t,s,a){e.clearRect(0,0,t,s),e.fillStyle="#FFFDF9",e.fillRect(0,0,t,s);let i=36,r=84,n=136,l=176;e.lineWidth=2,e.strokeStyle="#CBD5E1",e.beginPath(),e.moveTo(20,i),e.lineTo(t-20,i),e.moveTo(20,l),e.lineTo(t-20,l),e.stroke(),e.save(),e.setLineDash([7,6]),e.strokeStyle="#94A3B8",e.beginPath(),e.moveTo(20,r),e.lineTo(t-20,r),e.stroke(),e.restore(),e.strokeStyle="#E05252",e.lineWidth=2.6,e.beginPath(),e.moveTo(20,n),e.lineTo(t-20,n),e.stroke();let d=a.length>7?74:92;e.save(),e.font=`400 ${d}px 'VarelaRound', 'Hiragino Maru Gothic ProN', sans-serif`,e.fillStyle="rgba(148, 163, 184, 0.34)",e.textAlign="center",e.textBaseline="alphabetic",e.fillText(a,t/2,n),e.restore()}bindPlayingEvents(){this.container&&(this.container.onclick=e=>{let t=e.target,s=t?.closest("[data-lesson-choice]");if(s){let n=s.dataset.lessonChoice;n&&this.handleChoicePick(n,s);return}let a=t?.closest("[data-lesson-tile]");if(a){let n=Number(a.dataset.lessonTile);Number.isFinite(n)&&this.pickSpellTile(n);return}let i=t?.closest("[data-lesson-action]");if(!i)return;let r=i.dataset.lessonAction;if(r==="quit")c.playSfx("tap"),c.stopSpeech(),this.phase="ready",this.render();else if(r==="speak-normal")this.speakCurrent(0,.92);else if(r==="speak-slow")this.speakCurrent(0,.65);else if(r==="spell-undo")this.undoSpellLetter();else if(r==="spell-clear")this.clearSpellLetters();else if(r==="spell-hint")this.applySpellHint();else if(r==="spell-reveal")this.revealSpellAnswer();else if(r==="trace-clear"){c.playSfx("tap");let n=this.getCurrentQuestion();n&&this.traceCtx&&this.traceCanvas&&(this.drawTraceGuide(this.traceCtx,this.traceCanvas.width,this.traceCanvas.height,n.word.en),this.traceStrokes=0)}else r==="trace-done"?this.completeTraceStep():r==="next"&&this.nextQuestion()})}renderResult(){if(!this.container)return;let e=S(),t=_e(e.lessonTotalXp||0),s=y("lesson"),a=this.mistakeCount===0&&this.correctCount===this.questions.length;this.container.innerHTML=`
      <section class="mode-view lesson-view">
        <div class="lesson-result-card">
          <div class="lesson-result-head">
            <img class="lesson-ready-char" src="${s.image}" alt="${s.nameJa}" />
            <div>
              <div class="lesson-kicker">${a?"★ PERFECT LESSON ★":"★ LESSON COMPLETE ★"}</div>
              <h2 class="lesson-result-title">
                ${this.leveledUp?`🎊 レベルアップ！Lv.${t.level}！`:a?"👑 パーフェクト クリア！":"🎉 レッスン クリア！"}
              </h2>
              <p class="lesson-ready-desc">いろんなゲームで たのしく 英単語を みにつけたね！</p>
            </div>
          </div>

          <div class="lesson-result-stats">
            <div class="lesson-stat-box">
              <span>せいかい</span>
              <strong>${this.correctCount} / ${this.questions.length}</strong>
            </div>
            <div class="lesson-stat-box is-xp">
              <span>かくとくXP</span>
              <strong>+${this.xpEarned} XP</strong>
            </div>
            <div class="lesson-stat-box">
              <span>最大コンボ</span>
              <strong>${this.maxCombo}れんぞく</strong>
            </div>
            <div class="lesson-stat-box">
              <span>いまのレベル</span>
              <strong>Lv.${t.level}</strong>
            </div>
          </div>

          <div class="lesson-level-box">
            <div class="lesson-level-row">
              <span class="lesson-lv-badge">Lv.${t.level}</span>
              <span class="lesson-lv-xp">ごうけい ${e.lessonTotalXp||0} XP</span>
            </div>
            <div class="lesson-xp-track">
              <div class="lesson-xp-fill" style="width:${t.percent}%"></div>
            </div>
            <div class="lesson-xp-next">つぎのレベルまで あと ${t.nextLevelXp-t.currentXp} XP</div>
          </div>

          <div class="lesson-review-section">
            <h3 class="lesson-review-title">きょう れんしゅうした ターゲット${this.coreWords.length}単語（タップで発音）</h3>
            <div class="lesson-review-chips">
              ${this.coreWords.map(i=>`
                    <button type="button" class="lesson-review-chip" data-lesson-speak="${g(i.en)}">
                      ${I}
                      <strong>${g(i.en)}</strong>
                      <span>${g(i.ja)}</span>
                    </button>
                  `).join("")}
            </div>
          </div>

          <div class="lesson-ready-actions">
            <button type="button" class="btn-lesson-start" data-lesson-action="retry">
              🌟 もう1レッスンやる！ ▶
            </button>
            <button type="button" class="btn-secondary" data-lesson-action="setup">
              せっていをかえる
            </button>
            <button type="button" class="btn-secondary" data-lesson-action="home">
              ホームへもどる
            </button>
          </div>
        </div>
      </section>
    `,this.container.onclick=i=>{let r=i.target,n=r?.closest("[data-lesson-speak]");if(n){c.speakWord(n.dataset.lessonSpeak||"",{triggerEl:n});return}let l=r?.closest("[data-lesson-action]");if(!l)return;let d=l.dataset.lessonAction;d==="retry"?this.startLesson():d==="setup"?(c.playSfx("tap"),this.phase="ready",this.render()):d==="home"&&(c.playSfx("tap"),this.callbacks.onExitHome())}}};var mt=class{container=null;category="all";gradeBand="all";cpuDifficulty="normal";versusFaceToFace=!1;callbacks;constructor(e){this.callbacks=e}mount(e){this.container=e,this.render()}unmount(){this.container=null}render(){if(!this.container)return;let e=S(),t=y("battle"),s=Z.find(n=>n.id==="char_4")||Z[0],a=Z.find(n=>n.id==="char_3")||Z[0],i=[`<option value="all" ${this.category==="all"?"selected":""}>すべてのカテゴリ</option>`,...L.map(n=>`<option value="${n.id}" ${this.category===n.id?"selected":""}>${g(n.labelJa)}</option>`)].join("");this.container.innerHTML=`
      <section class="mode-view battle-hub-view">
        <div class="battle-hub-hero">
          <img class="battle-hub-char" src="${t.image}" alt="${t.nameJa}" />
          <div class="battle-hub-intro">
            <div class="battle-kicker">SPEED BATTLE ARENA</div>
            <h2 class="battle-hub-title">⚔️ 対戦モード（たいせん）</h2>
            <p class="battle-hub-desc">${g(t.greeting)}</p>
            <div class="battle-hub-filters">
              <label class="battle-filter-item">
                <span>カテゴリ</span>
                <select class="lesson-select" data-battle-select="category">${i}</select>
              </label>
              <div class="battle-filter-item">
                <span>学年</span>
                <div class="lesson-pill-row">
                  ${U.map(n=>`
                      <button type="button" class="lesson-pill-btn ${this.gradeBand===n?"is-active":""}" data-battle-grade="${n}">
                        ${N[n]}
                      </button>
                    `).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="battle-cards-grid">
          <div class="battle-option-card is-cpu">
            <div class="battle-option-head">
              <div>
                <span class="battle-option-badge">全10もん ・ CPUしょうり ${e.karutaCpuWins||0}かい</span>
                <h3 class="battle-option-title">🤖 CPUスピード対戦</h3>
              </div>
              <img class="battle-option-char" src="${s.image}" alt="${s.nameJa}" />
            </div>
            <p class="battle-option-desc">CPUより早く正しい英単語カードを取ろう！つよさは3段階からえらべるよ。</p>
            <div class="battle-sub-options">
              <span class="battle-sub-label">CPUのつよさ</span>
              <div class="lesson-pill-row">
                <button type="button" class="lesson-pill-btn ${this.cpuDifficulty==="easy"?"is-active":""}" data-battle-cpu="easy">🌱 やさしい</button>
                <button type="button" class="lesson-pill-btn ${this.cpuDifficulty==="normal"?"is-active":""}" data-battle-cpu="normal">⚡ ふつう</button>
                <button type="button" class="lesson-pill-btn ${this.cpuDifficulty==="hard"?"is-active":""}" data-battle-cpu="hard">🔥 つよい</button>
              </div>
            </div>
            <button type="button" class="btn-battle-launch is-cpu" data-battle-action="start-cpu">
              🤖 CPU対戦スタート！ ▶
            </button>
          </div>

          <div class="battle-option-card is-versus">
            <div class="battle-option-head">
              <div>
                <span class="battle-option-badge">1P vs 2P ・ 全10もん</span>
                <h3 class="battle-option-title">🆚 2人対戦（対面モード対応）</h3>
              </div>
              <img class="battle-option-char" src="${a.image}" alt="${a.nameJa}" />
            </div>
            <p class="battle-option-desc">1台のスマホ・タブレット・PCで、友だちや家族と早押しバトル！向かい合わせで遊べる対面モードつき。</p>
            <div class="battle-sub-options">
              <span class="battle-sub-label">画面のむき</span>
              <div class="lesson-pill-row">
                <button type="button" class="lesson-pill-btn ${this.versusFaceToFace?"":"is-active"}" data-battle-face="off">📱 ふつう（ならんで対戦）</button>
                <button type="button" class="lesson-pill-btn ${this.versusFaceToFace?"is-active":""}" data-battle-face="on">🔄 対面モード（むかい合わせ）</button>
              </div>
            </div>
            <button type="button" class="btn-battle-launch is-versus" data-battle-action="start-versus">
              🆚 2人対戦スタート！ ▶
            </button>
          </div>
        </div>

        <div class="battle-hub-footer">
          <button type="button" class="btn-secondary" data-battle-action="home">ホームへもどる</button>
        </div>
      </section>
    `;let r=this.container.querySelector('[data-battle-select="category"]');r&&(r.onchange=()=>{this.category=r.value,c.playSfx("tap")}),this.container.onclick=n=>{let l=n.target,d=l?.closest("[data-battle-grade]");if(d){this.gradeBand=d.dataset.battleGrade||"all",c.playSfx("tap"),this.render();return}let u=l?.closest("[data-battle-cpu]");if(u){this.cpuDifficulty=u.dataset.battleCpu||"normal",c.playSfx("tap"),this.render();return}let h=l?.closest("[data-battle-face]");if(h){this.versusFaceToFace=h.dataset.battleFace==="on",c.playSfx("tap"),this.render();return}let p=l?.closest("[data-battle-action]");if(!p)return;let m=p.dataset.battleAction;m==="start-cpu"?(c.playSfx("tap"),this.callbacks.onLaunchBattle({rule:"cpu",cpuDifficulty:this.cpuDifficulty,category:this.category,gradeBand:this.gradeBand,autoStart:!0})):m==="start-versus"?(c.playSfx("tap"),this.callbacks.onLaunchBattle({rule:"versus",versusFaceToFace:this.versusFaceToFace,category:this.category,gradeBand:this.gradeBand,autoStart:!0})):m==="home"&&(c.playSfx("tap"),this.callbacks.onExitHome())}}};function Xs(o){return de.includes(o)}var Vt=class{rootEl;titleOverlayEl;appShellEl;navEl;stageEl;stampModalRootEl;rankingModalRootEl;stampToastRootEl;ambient=null;activeController=null;screen="playing";mode="home";score=0;combo=0;paused=!1;rankingModalOpen=!1;stampModalOpen=!1;justStampedDay=null;newlyUnlockedThemes=[];stampToastTimer=null;studyTimeAccum=0;studyTimeMode=null;lastRafTime=0;rafId=0;encyclopedia;flashcard;listening;karuta;timeAttack;memory;spell;wordPuzzle;writing;studyRecords;stickerBook;stepLesson;battleHub;constructor(){this.rootEl=document.getElementById("app-root"),this.titleOverlayEl=document.getElementById("title-overlay"),this.appShellEl=document.getElementById("app-shell"),this.navEl=document.getElementById("top-nav"),this.stageEl=document.getElementById("mode-stage"),this.stampModalRootEl=document.createElement("div"),this.stampModalRootEl.id="stamp-modal-root",this.rootEl.appendChild(this.stampModalRootEl),this.rankingModalRootEl=document.createElement("div"),this.rankingModalRootEl.id="ranking-modal-root",this.rootEl.appendChild(this.rankingModalRootEl),this.stampToastRootEl=document.createElement("div"),this.stampToastRootEl.id="stamp-toast-root",this.rootEl.appendChild(this.stampToastRootEl);try{let t=document.getElementById("bg-canvas");t&&(this.ambient=new Je(t))}catch{this.ambient=null}Ts(t=>this.handleStampAwarded(t)),Fs(t=>this.handleStickersUnlocked(t)),Be.setCallbacks({onOpenStickerBook:()=>this.openMode("stickerbook"),onClosed:()=>this.syncState()});let e=(t,s,a)=>{this.score=t,this.combo=s,s>0&&Fe(s),this.screen=a?"gameover":"playing",a&&(this.flushStudyTime(!0),he()||Es()),this.syncState()};this.encyclopedia=new Ue(()=>this.syncState()),this.flashcard=new Ve({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.listening=new Ze({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.karuta=new Xe({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.timeAttack=new et({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.memory=new at({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.spell=new rt({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.wordPuzzle=new ot({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.writing=new lt(t=>{t!==void 0&&(this.combo=t,t>0&&Fe(t)),this.syncState()}),this.studyRecords=new ct({onOpenMode:t=>this.openMode(t),onOpenStampModal:()=>this.openStampModal()}),this.stickerBook=new dt({onOpenMode:t=>this.openMode(t),onOpenStampModal:()=>this.openStampModal(),onStickersRead:()=>this.syncState()}),this.stepLesson=new pt({onStateChange:e,onExitHome:()=>this.openMode("home")}),this.battleHub=new mt({onLaunchBattle:t=>this.launchBattle(t),onExitHome:()=>this.openMode("home")})}boot(){try{this.applyTheme(Ft().activeTheme)}catch{this.applyTheme("classic")}this.titleOverlayEl.classList.add("is-hidden"),this.titleOverlayEl.innerHTML="",this.appShellEl.classList.remove("is-hidden","is-modal-hidden"),this.appShellEl.removeAttribute("aria-hidden"),this.screen="playing",this.bindGlobalEvents(),this.registerWindowHandle(),this.openMode("home"),this.lastRafTime=performance.now();let e=t=>{let s=Math.min(.05,Math.max(0,(t-this.lastRafTime)/1e3));this.lastRafTime=t,this.paused||this.step(s),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e),this.hydrateAsync()}async hydrateAsync(){try{let e=await Ss();c.setMuted(e.muted),c.setBgmEnabled(e.bgmEnabled),this.applyTheme(e.dailyStamps.activeTheme),this.syncState(),this.mode==="home"?this.renderHomeHub():this.mode==="records"?this.studyRecords.refresh():this.mode==="stickerbook"&&this.stickerBook.refresh(),this.stampModalOpen&&this.renderStampModal(),this.rankingModalOpen&&this.renderRankingModalView()}catch{}try{await document.fonts?.ready}catch{}}applyTheme(e){try{document.documentElement.dataset.theme=e,this.ambient?.setTheme(e)}catch{}}flushStudyTime(e=!1){if(!this.studyTimeMode){this.studyTimeAccum=0;return}let t=e?1:5;if(this.studyTimeAccum>=t){let s=Math.floor(this.studyTimeAccum);this.studyTimeAccum-=s,Ls(this.studyTimeMode,s)}}syncModalShellVisibility(){let e=this.stampModalOpen||this.rankingModalOpen;this.appShellEl.classList.toggle("is-modal-hidden",e),e?this.appShellEl.setAttribute("aria-hidden","true"):this.appShellEl.removeAttribute("aria-hidden")}openStampModal(){c.unlockAndStartBgm(),this.closeRankingModal(),this.stampModalOpen=!0,this.justStampedDay=null,this.newlyUnlockedThemes=[],this.dismissStampToast(),this.syncModalShellVisibility(),this.renderStampModal()}closeStampModal(){this.stampModalOpen=!1,this.justStampedDay=null,this.newlyUnlockedThemes=[],this.stampModalRootEl.innerHTML="",this.syncModalShellVisibility()}openRankingModal(){c.unlockAndStartBgm(),this.closeStampModal(),this.rankingModalOpen=!0,this.syncModalShellVisibility(),this.renderRankingModalView()}closeRankingModal(){this.rankingModalOpen=!1,this.rankingModalRootEl.innerHTML="",this.rankingModalRootEl.onclick=null,this.syncModalShellVisibility()}renderRankingModalView(){if(!this.rankingModalOpen){this.rankingModalRootEl.innerHTML="";return}this.rankingModalRootEl.innerHTML=Ws(ze()),this.rankingModalRootEl.onclick=e=>{let t=e.target,s=t?.closest("[data-title-action]");if(!s)return;let a=s.dataset.titleAction;if(a==="close-ranking"){if(s.classList.contains("modal-backdrop")&&t!==s)return;c.playSfx("tap"),this.closeRankingModal()}else a==="play-timeattack"&&(c.playSfx("tap"),this.closeRankingModal(),this.openMode("timeattack"))}}handleStampAwarded(e){e.awarded&&(c.playSfx(e.newlyUnlockedThemes.length>0?"fanfare":"stamp"),this.syncState(),this.mode==="home"?this.renderHomeHub():this.mode==="records"?this.studyRecords.refresh():this.mode==="stickerbook"&&this.stickerBook.refresh(),this.stampModalOpen?(this.justStampedDay=e.dayInCard,this.newlyUnlockedThemes=e.newlyUnlockedThemes,this.renderStampModal()):this.showStampToast(e))}handleStickersUnlocked(e){e.length!==0&&(this.syncState(),this.mode==="home"?this.renderHomeHub():this.mode==="records"?this.studyRecords.refresh():this.mode==="stickerbook"&&this.stickerBook.refresh(),Be.enqueue(e))}showStampToast(e){this.dismissStampToast(),this.stampToastRootEl.innerHTML=Hs(e),this.stampToastRootEl.onclick=t=>{t.target?.closest('[data-toast-action="open-stamp"]')&&(c.playSfx("tap"),this.openStampModal())},this.stampToastTimer=window.setTimeout(()=>{this.dismissStampToast()},5200)}dismissStampToast(){this.stampToastTimer!==null&&(window.clearTimeout(this.stampToastTimer),this.stampToastTimer=null),this.stampToastRootEl.innerHTML="",this.stampToastRootEl.onclick=null}renderStampModal(){if(!this.stampModalOpen){this.stampModalRootEl.innerHTML="";return}this.stampModalRootEl.innerHTML=Ps({data:Ft(),justStampedDay:this.justStampedDay,newlyUnlockedThemes:this.newlyUnlockedThemes}),this.stampModalRootEl.onclick=e=>{let t=e.target,s=t?.closest("[data-stamp-action]");if(!s)return;let a=s.dataset.stampAction;if(a==="close"){if(s.classList.contains("modal-backdrop")&&t!==s)return;c.playSfx("tap"),this.closeStampModal()}else if(a==="claim-today")c.unlockAndStartBgm(),Oe("manual");else if(a==="select-theme"){let i=s.dataset.themeId;i&&Ms(i)&&(c.playSfx("reveal"),this.applyTheme(i),this.syncState(),this.renderStampModal())}}}step(e){try{this.ambient?.step(e),this.ambient?.draw()}catch{}this.screen!=="title"&&!document.hidden&&Xs(this.mode)&&(this.studyTimeMode=this.mode,this.studyTimeAccum+=e,this.studyTimeAccum>=5&&this.flushStudyTime(!1)),this.activeController?.tick?.(e)}bindGlobalEvents(){let e=()=>{c.unlockAndStartBgm()};window.addEventListener("pointerdown",e,{once:!0}),window.addEventListener("touchstart",e,{once:!0,passive:!0}),window.addEventListener("keydown",e,{once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.flushStudyTime(!0)}),window.addEventListener("pagehide",()=>{this.flushStudyTime(!0)}),window.addEventListener("keydown",t=>{if(this.stampModalOpen){t.key==="Escape"&&(t.preventDefault(),c.playSfx("tap"),this.closeStampModal());return}if(this.rankingModalOpen){t.key==="Escape"&&(t.preventDefault(),c.playSfx("tap"),this.closeRankingModal());return}this.activeController?.onKeyDown?.(t)})}registerWindowHandle(){let e={state:this.buildSnapshot(),sim:t=>{let s=Math.max(1,Math.round(t*60)),a=t/s;for(let i=0;i<s;i++)this.step(a);this.flushStudyTime(!0),this.syncState()},pause:()=>{this.flushStudyTime(!0),this.paused=!0,this.syncState()},resume:()=>{this.paused=!1,this.lastRafTime=performance.now(),this.syncState()},openMode:t=>{this.openMode(t)},startApp:()=>this.startApp("home"),openStampModal:()=>this.openStampModal(),previewStickerUnlock:t=>{let a=(t&&t.length>0?t:["karuta_first","combo_5","perfect_1"]).map(i=>re(i)).filter(i=>!!i);a.length>0&&Be.showStickers(a)}};window.game=e}buildSnapshot(){let e=S(),t=e.dailyStamps,s=Ut(e);return{screen:this.screen,mode:this.mode,score:this.score,lives:3,player:{studiedCount:e.studiedWordIds.length,karutaBest:e.karutaBestCards,timeAttackBest:e.timeAttackBestScore,combo:this.combo,totalStamps:t.totalStamps,stampStreak:t.currentStreak,stampedToday:he(),activeTheme:t.activeTheme,totalStudySeconds:e.studyRecord.totalStudySeconds,accuracyRate:Ee(e.studyRecord),unlockedBadges:s.filter(a=>a.unlocked).length,stickerCount:Le(),stickerTotal:Y.length},paused:this.paused,muted:c.isMuted()}}syncState(){window.game&&(window.game.state=this.buildSnapshot()),this.renderNav()}startApp(e="home"){c.unlockAndStartBgm(),this.closeRankingModal(),this.closeStampModal(),this.titleOverlayEl.classList.add("is-hidden"),this.appShellEl.classList.remove("is-hidden"),this.screen="playing",this.openMode(e)}launchBattle(e){this.openMode("karuta"),this.karuta.configureBattle({rule:e.rule,cpuDifficulty:e.cpuDifficulty,versusFaceToFace:e.versusFaceToFace,category:e.category,gradeBand:e.gradeBand,autoStart:e.autoStart})}openMode(e){switch(this.flushStudyTime(!0),this.studyTimeMode=Xs(e)?e:null,this.studyTimeAccum=0,c.stopSpeech(),w.dismiss(),Be.dismiss(!0),k.clear(),this.activeController&&(this.activeController.unmount(),this.activeController=null),this.mode=e,this.screen="playing",this.score=0,this.combo=0,this.stageEl.scrollTop=0,e){case"home":this.renderHomeHub();break;case"lesson":this.activeController=this.stepLesson,this.stepLesson.mount(this.stageEl);break;case"battle":this.activeController=this.battleHub,this.battleHub.mount(this.stageEl);break;case"records":this.activeController=this.studyRecords,this.studyRecords.mount(this.stageEl);break;case"stickerbook":this.activeController=this.stickerBook,this.stickerBook.mount(this.stageEl);break;case"encyclopedia":this.activeController=this.encyclopedia,this.encyclopedia.mount(this.stageEl);break;case"flashcard":this.activeController=this.flashcard,this.flashcard.mount(this.stageEl);break;case"listening":this.activeController=this.listening,this.listening.mount(this.stageEl);break;case"karuta":this.activeController=this.karuta,this.karuta.mount(this.stageEl);break;case"timeattack":this.activeController=this.timeAttack,this.timeAttack.mount(this.stageEl);break;case"memory":this.activeController=this.memory,this.memory.mount(this.stageEl);break;case"spell":this.activeController=this.spell,this.spell.mount(this.stageEl);break;case"wordpuzzle":this.activeController=this.wordPuzzle,this.wordPuzzle.mount(this.stageEl);break;case"writing":this.activeController=this.writing,this.writing.mount(this.stageEl);break}this.syncState()}renderNav(){let e=c.isMuted(),t=c.isBgmEnabled(),s=he(),a=Bt().length,i=[{id:"home",label:"ホーム"},{id:"lesson",label:"🌟 レッスン",kind:"lesson"},{id:"battle",label:"⚔️ 対戦",kind:"battle"},{id:"encyclopedia",label:"カード図鑑"},{id:"flashcard",label:"暗記カード"},{id:"listening",label:"リスニング"},{id:"karuta",label:"英語かるた"},{id:"timeattack",label:"タイムアタック"},{id:"memory",label:"神経衰弱"},{id:"spell",label:"スペル"},{id:"wordpuzzle",label:"ワードパズル"},{id:"writing",label:"書く練習"}];this.navEl.innerHTML=`
      <div class="nav-brand" data-nav="home">
        <span class="nav-logo-mark">Aa</span>
        <span class="nav-title">英単語カードマスター</span>
      </div>

      <nav class="nav-tabs" aria-label="学習モード">
        ${i.map(r=>`<button type="button" class="nav-tab ${r.kind?`is-${r.kind}`:""} ${this.mode===r.id?"is-active":""}" data-nav="${r.id}">${r.label}</button>`).join("")}
      </nav>

      <div class="nav-audio-controls">
        <button type="button" class="nav-icon-btn nav-stickerbook-btn ${this.mode==="stickerbook"?"is-active":""} ${a>0?"has-notify":""}" data-nav="stickerbook" aria-label="ごほうび帳" title="ごほうび帳">
          <span aria-hidden="true">📒</span>
          <span>ごほうび帳</span>
          ${a>0?'<span class="stamp-notify-dot" aria-hidden="true"></span>':""}
        </button>
        <button type="button" class="nav-icon-btn nav-records-btn ${this.mode==="records"?"is-active":""}" data-nav="records" aria-label="学習のきろく" title="学習のきろく">
          <span aria-hidden="true">📊</span>
          <span>きろく</span>
        </button>
        <button type="button" class="nav-icon-btn nav-stamp-btn ${s?"":"has-notify"}" data-nav-stamp="open" aria-label="デイリーログインスタンプ" title="デイリーログインスタンプ">
          <span aria-hidden="true">📅</span>
          <span>スタンプ</span>
          ${s?"":'<span class="stamp-notify-dot" aria-hidden="true"></span>'}
        </button>
        <button type="button" class="nav-icon-btn ${t&&!e?"is-on":""}" data-audio="bgm" aria-label="BGM切り替え" title="BGMオン/オフ">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
          <span>BGM</span>
        </button>
        <button type="button" class="nav-icon-btn ${e?"":"is-on"}" data-audio="mute" aria-label="ミュート切り替え" title="音声オン/オフ">
          ${e?'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg><span>消音</span>':'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span>音あり</span>'}
        </button>
      </div>
    `;try{let r=this.navEl.querySelector(".nav-tabs"),n=this.navEl.querySelector(".nav-tab.is-active");if(r&&n){let l=n.offsetLeft-r.offsetLeft,d=l+n.offsetWidth;l<r.scrollLeft?r.scrollLeft=Math.max(0,l-8):d>r.scrollLeft+r.clientWidth&&(r.scrollLeft=d-r.clientWidth+8)}}catch{}this.navEl.onclick=r=>{let n=r.target;if(n?.closest("[data-nav-stamp]")){c.playSfx("tap"),this.openStampModal();return}let d=n?.closest("[data-nav]");if(d){let h=d.dataset.nav;h&&(c.playSfx("tap"),this.openMode(h));return}let u=n?.closest("[data-audio]");if(u){let h=u.dataset.audio;if(h==="mute"){let p=c.toggleMute();F(m=>{m.muted=p}),p||c.playSfx("tap"),this.syncState()}else if(h==="bgm"){let p=!c.isBgmEnabled();c.setBgmEnabled(p),F(m=>{m.bgmEnabled=p}),c.playSfx("tap"),this.syncState()}}}}renderHomeHub(){let e=S(),t=e.dailyStamps,s=he(),a=Le(),i=Bt().length,r=y("home"),n=y("battle"),l=Jt(e.studyRecord.totalStudySeconds),d=_e(e.lessonTotalXp||0),u=[{id:"encyclopedia",title:"カード図鑑",subtitle:`${L.length}カテゴリ・${$.length}語を一覧で確認。発音と4線つづり（答えあり／ヒント／なし）を練習しよう。`,badge:`学習済み ${e.studiedWordIds.length}/${$.length}`,charId:"char_1",accent:"#0F766E",bg:"#E6F7F5"},{id:"flashcard",title:"暗記カードテスト",subtitle:"じぶんのペースでカードをめくって確認！「わかる」「もういちど」で仕分けて苦手な単語を復習しよう。",badge:e.flashcardBestKnown>0?`さいこう ${e.flashcardBestKnown}まい`:"じぶんのペースで復習",charId:"char_1",accent:"#7C3AED",bg:"#F3E8FF"},{id:"listening",title:"リスニングクイズ",subtitle:"ネイティブ音声を聴いて、4まいのイラストカードから正しい答えを選ぼう！全10もんに挑戦。",badge:e.listeningBestScore>0?`ベスト ${e.listeningBestScore}てん`:"全10もんクイズ",charId:"char_5",accent:"#0D9488",bg:"#CCFBF1"},{id:"timeattack",title:"タイムアタック",subtitle:"60秒スピード勝負！イラストと日本語・発音を見て、4択の英単語カードを次々と答えよう！ランキング機能つき。",badge:e.timeAttackBestScore>0?`🏆 1位 ${e.timeAttackBestScore.toLocaleString()}てん`:"60秒ランキング挑戦",charId:"char_3",accent:"#BE123C",bg:"#FFE4E6"},{id:"karuta",title:"英語かるた",subtitle:"タイムアタック・CPUスピード対戦・2人対戦・サバイバルの4つのルールで英単語かるたに挑戦！",badge:`自己ベスト ${e.karutaBestCards}まい`,charId:"char_3",accent:"#EA580C",bg:"#FFF1E6"},{id:"memory",title:"神経衰弱",subtitle:"英単語カードと日本語訳カードのペアさがし！ペアがそろうと発音が再生されるよ。",badge:e.memoryBestTurns6?`ベスト ${e.memoryBestTurns6}手`:"ペアさがし",charId:"char_2",accent:"#B45309",bg:"#FEF7E0"},{id:"spell",title:"スペルチャレンジ",subtitle:"イラストと日本語を見て、文字タイルを4線にならべて英単語のつづりを完成させよう。",badge:`連続正解 ${e.spellBestStreak}もん`,charId:"char_4",accent:"#1D4ED8",bg:"#EBF3FF"},{id:"wordpuzzle",title:"ワードパズル",subtitle:"覚えた英単語のアルファベットを楽しくならびかえ！ヒントやゆっくり発音もつかえるよ。",badge:e.wordPuzzleBestScore>0?`ベスト ${e.wordPuzzleBestScore}てん`:"アルファベット並び替え",charId:"char_4",accent:"#15803D",bg:"#DCFCE7"},{id:"writing",title:"書く練習",subtitle:"4線ノートに指やペンでなぞって練習！赤いベースラインを意識してていねいに書こう。",badge:"4線なぞり書き",charId:"char_6",accent:"#4338CA",bg:"#EEF0FF"}];this.stageEl.innerHTML=`
      <section class="mode-view home-view">
        <div class="home-featured-grid">
          <div class="home-main-lesson-card">
            <div class="home-main-lesson-top">
              <div class="home-main-lesson-badges">
                <span class="home-lesson-pill">🌟 メイン・おすすめ</span>
                <span class="home-lesson-lv">Lv.${d.level} ・ ${e.lessonTotalXp||0} XP</span>
              </div>
              <div class="home-main-lesson-body">
                <div class="home-main-lesson-text">
                  <h2 class="home-main-lesson-title">きょうのステップレッスン</h2>
                  <p class="home-main-lesson-desc">えらばれた3つの単語を、リスニング・かるた・スペル・4線なぞりの4つの形で出題！ランダム順の全12もんをクリアしよう！</p>
                  <div class="home-lesson-flow">
                    <span>🎧 リスニング</span>
                    <span>▶</span>
                    <span>🃏 かるた</span>
                    <span>▶</span>
                    <span>🔤 スペル</span>
                    <span>▶</span>
                    <span>✏️ 4線なぞり</span>
                  </div>
                </div>
                <img class="home-main-lesson-char" src="${r.image}" alt="${r.nameJa}" />
              </div>
              <div class="home-lesson-xp-bar">
                <div class="home-lesson-xp-fill" style="width:${d.percent}%"></div>
              </div>
            </div>
            <div class="home-main-lesson-actions">
              <button type="button" class="btn-home-lesson-start" data-home-action="start-lesson">
                🌟 レッスンをはじめる ▶
              </button>
              <button type="button" class="btn-home-lesson-setup" data-open-mode="lesson">
                カテゴリ・学年をえらぶ
              </button>
            </div>
          </div>

          <div class="home-battle-card">
            <div class="home-battle-top">
              <span class="home-battle-pill">⚔️ 対戦モード（たいせん）</span>
              <div class="home-battle-head">
                <div>
                  <h3 class="home-battle-title">スピード対戦アリーナ</h3>
                  <p class="home-battle-desc">CPUとの早押しバトルや、1台で友だち・家族とあそべる2人対戦（対面モード対応）にすぐ挑戦！</p>
                </div>
                <img class="home-battle-char" src="${n.image}" alt="${n.nameJa}" />
              </div>
            </div>
            <div class="home-battle-actions">
              <button type="button" class="btn-home-battle-cpu" data-home-action="battle-cpu">
                🤖 CPU対戦
              </button>
              <button type="button" class="btn-home-battle-vs" data-home-action="battle-versus">
                🆚 2人対戦
              </button>
              <button type="button" class="btn-home-battle-lobby" data-open-mode="battle">
                対戦ロビー ▶
              </button>
            </div>
          </div>
        </div>

        <div class="home-utility-bar">
          <div class="home-stats-strip">
            <div class="home-stat-chip">
              <span>おぼえた単語</span>
              <strong>${e.studiedWordIds.length} / ${$.length}語</strong>
            </div>
            <div class="home-stat-chip">
              <span>学習時間</span>
              <strong>${l}</strong>
            </div>
            <button type="button" class="btn-stickerbook-home ${i>0?"has-notify":""}" data-open-mode="stickerbook">
              <span aria-hidden="true">📒</span>
              <span>ごほうび帳（${a}/${Y.length}）</span>
              ${i>0?'<span class="sticker-new-pill">NEW!</span>':""}
            </button>
            <button type="button" class="btn-records-home" data-open-mode="records">
              <span aria-hidden="true">📊</span>
              <span>学習のきろく</span>
            </button>
            <button type="button" class="btn-stamp-home ${s?"":"has-notify"}" data-home-stamp="open">
              <span aria-hidden="true">📅</span>
              <span>スタンプ（${t.totalStamps}こ）</span>
              ${s?'<span class="stamp-done-pill">本日済</span>':'<span class="stamp-notify-pill">きょう分あり!</span>'}
            </button>
            <button type="button" class="btn-ranking-home" data-home-ranking="open">
              <span aria-hidden="true">🏆</span>
              <span>ランキング</span>
            </button>
            <button type="button" class="btn-speak-mini" data-home-speak="hello">
              ${I}
              <span>Hello!</span>
            </button>
          </div>
        </div>

        <div class="home-section-heading">
          <h3>🎮 じぶんのすきなミニゲームをえらぶ</h3>
          <span>カード図鑑や各種ミニゲームもいつでもあそべるよ</span>
        </div>

        <div class="home-modes-grid">
          ${u.map(h=>{let p=Z.find(m=>m.id===h.charId)||Z[0];return`
                <button type="button" class="mode-tile" data-open-mode="${h.id}" style="--tile-accent:${h.accent}; --tile-bg:${h.bg}">
                  <div class="mode-tile-top">
                    <span class="mode-tile-badge">${h.badge}</span>
                  </div>
                  <div class="mode-tile-main">
                    <div class="mode-tile-text">
                      <h3 class="mode-tile-title">${h.title}</h3>
                      <p class="mode-tile-desc">${h.subtitle}</p>
                    </div>
                    <img class="mode-tile-char" src="${p.image}" alt="${p.nameJa}" />
                  </div>
                  <div class="mode-tile-cta">あそぶ・まなぶ ▶</div>
                </button>
              `}).join("")}
        </div>
      </section>
    `,this.stageEl.onclick=h=>{let p=h.target,m=p?.closest("[data-home-action]");if(m){let v=m.dataset.homeAction;if(v==="start-lesson"){c.playSfx("tap"),this.openMode("lesson"),this.stepLesson.startImmediate();return}if(v==="battle-cpu"){c.playSfx("tap"),this.launchBattle({rule:"cpu",cpuDifficulty:"normal",category:"all",gradeBand:"all",autoStart:!0});return}if(v==="battle-versus"){c.playSfx("tap"),this.launchBattle({rule:"versus",versusFaceToFace:!1,category:"all",gradeBand:"all",autoStart:!0});return}}if(p?.closest("[data-home-stamp]")){c.playSfx("tap"),this.openStampModal();return}if(p?.closest("[data-home-ranking]")){c.playSfx("tap"),this.openRankingModal();return}let f=p?.closest("[data-home-speak]");if(f){c.speakWord(f.dataset.homeSpeak||"hello",{triggerEl:f});return}let _=p?.closest("[data-open-mode]");if(_){let v=_.dataset.openMode;v&&(c.playSfx("tap"),this.openMode(v))}}}},ea=!1;function ta(){if(!ea){ea=!0;try{new Vt().boot()}catch(o){console.error("Failed to boot EnglishWordsCardApp:",o)}}}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",ta,{once:!0}):ta();})();
