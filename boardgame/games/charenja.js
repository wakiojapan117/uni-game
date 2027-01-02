/* チャーレンジャーズ！：デッキを育てて自動で戦う大会。カードと効果は自作 */
(()=>{
const CSS=`
.charenja-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:800;font-size:14px;flex:none;min-height:32px}
.charenja-lead{text-align:center;font-weight:800;font-size:20px;margin:2px 0 8px;flex:none;line-height:1.35}
.charenja-lead small{display:block;font-weight:700;font-size:13px;color:var(--sub)}
.charenja-foot{flex:none;margin-top:10px}
/* カード。文字の大きさ（em）はカードの幅の1/10 */
.charenja-k{position:relative;display:flex;flex-direction:column;flex:none;min-width:0;padding:0;border-radius:1em;background:#fff;color:#2f3640;box-shadow:0 1px 2px #3f547355,0 .35em .9em #3f547333;text-align:center;line-height:1.3;font-weight:800}
.charenja-k header{flex:none;display:flex;align-items:center;gap:.3em;height:2.6em;padding-right:.4em}
.charenja-k i{flex:0 0 1.4em;height:100%;font-style:normal;font-size:1.9em;line-height:1;display:grid;place-items:center;background:var(--c);color:#fff;border-radius:.52em 0 .4em 0}
.charenja-k b{flex:1;min-width:0;font-size:1.12em;line-height:1.15;letter-spacing:-.04em;white-space:nowrap}.charenja-k b.s{font-size:.93em}.charenja-k b.l{font-size:.94em;white-space:normal;word-break:keep-all}
.charenja-k img{display:block;flex:1 1 0;min-height:0;width:calc(100% - .9em);margin:.3em .45em 0;border-radius:.6em;object-fit:cover}
.charenja-k p{flex:none;min-height:3.6em;display:grid;place-items:center;margin:0;padding:.4em .45em;font-size:1em;font-weight:700;line-height:1.32;line-break:strict;word-break:normal;word-break:auto-phrase;text-wrap:balance}.charenja-k p.lg{font-size:.92em;line-height:1.26;padding:.3em .35em}.charenja-k p.no{min-height:2.3em;color:#8d98a5}
.charenja-k footer{flex:none;height:2.3em;display:flex;align-items:center;justify-content:center;gap:.35em;background:var(--c);color:#fff;font-size:1.12em;letter-spacing:-.03em;white-space:nowrap;border-radius:0 0 .88em .88em}.charenja-k svg{width:1.65em;flex:none;display:block}
.charenja-k u{position:absolute;right:.7em;top:2.9em;z-index:2;min-width:1.7em;height:1.7em;padding:0 .4em;border-radius:.9em;background:#2f3640;color:#fff;font-size:1.15em;line-height:1.7em;text-decoration:none}
/* 小さいカード（控え・低い画面の試合）：力・紋章・絵・仲間の名 */
.charenja-k.m{border-radius:8px}.charenja-k.m header{height:19px;padding-right:4px;justify-content:space-between;color:var(--c)}.charenja-k.m i{flex:0 0 21px;font-size:15px;border-radius:7px 0 6px 0}.charenja-k.m header svg{width:15px}.charenja-k.m img{width:calc(100% - 6px);margin:2px 3px 3px;border-radius:5px}.charenja-k.m footer{height:15px;font-size:9px;border-radius:0 0 7.5px 7.5px}.charenja-k.m footer.l{font-size:8px;letter-spacing:-.06em}.charenja-k.m u{right:-3px;top:auto;bottom:10px;min-width:0;height:18px;padding:0 5px;border-radius:9px;font-size:12px;line-height:18px;background:#ea7751}
/* 並べたカード */
.charenja-list{flex:1;min-height:0;overflow-y:auto;display:grid;gap:7px;align-content:start}
.charenja-hold{flex:1;min-height:0;container-type:size;display:flex}
.charenja-hold .charenja-list{--w:min((100cqw - 16px)/3,158px);display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:16px 7px;overflow:visible;padding:8px 0 4px;max-width:calc(var(--w)*3 + 18px);margin:auto;height:100%}
.charenja-hold .charenja-list.two{max-width:none;margin:0;overflow-y:auto;align-content:flex-start;gap:14px 7px;padding:10px 0 8px}
.charenja-it{width:var(--w);height:min(var(--w)*1.82,(100cqh - 32px)/2);font-size:calc(var(--w)/10);transition:transform .16s,box-shadow .16s,opacity .16s}.two .charenja-it{height:calc(var(--w)*1.62)}
.charenja-it.on{transform:translateY(-6px);box-shadow:0 0 0 4px #ea7751,0 .7em 1.3em #3f547344}
.charenja-it.on::after{content:"";position:absolute;right:.75em;top:3.25em;z-index:3;width:28px;height:28px;border-radius:50%;background:#ea7751 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6.5 12.5l3.8 3.8 7.2-8' fill='none' stroke='%23fff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");box-shadow:0 0 0 2.5px #fff}
.charenja-it.cut>*{opacity:.32;filter:grayscale(1)}.charenja-it.cut::after{content:"外す";position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) rotate(-8deg);padding:.15em .7em;border-radius:.5em;background:#2f3640;color:#fff;font-size:1.5em;white-space:nowrap}
.charenja-it.dl{animation:charenja-dl .34s cubic-bezier(.3,1.2,.5,1) both}@keyframes charenja-dl{from{opacity:0;transform:translateY(60px) rotate(7deg) scale(.8)}}
/* いまのデッキ：えらぶ画面の下に小さく並べる */
.charenja-dk{flex:none;margin-top:8px;padding:6px 8px 8px;border-radius:16px;background:#ffffff8c}.charenja-dk>small{display:block;height:18px;font-size:12.5px;line-height:15px;font-weight:800;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.charenja-dk>div{display:flex;gap:5px;overflow-x:auto;padding:5px 4px 3px 1px;scrollbar-width:none}.charenja-dk>div::-webkit-scrollbar{display:none}
.charenja-dk .charenja-k{width:42px;height:54px;font-size:4.3px}.charenja-dk .charenja-k.m footer{height:6px;font-size:0;border-radius:0 0 7px 7px}.charenja-dk .charenja-k.m header{height:17px;padding-right:3px}.charenja-dk .charenja-k.m i{flex-basis:19px;font-size:14px}.charenja-dk .charenja-k.m img{margin:2px 3px}
@media(min-height:740px){.charenja-dk>div{flex-wrap:wrap;gap:7px 5px;max-height:137px;overflow-y:auto}.charenja-dk .charenja-k{height:60px}}
@media(min-width:600px){.charenja-hold .charenja-list:not(.two){--w:min((100cqw - 16px)/3,158px,(100cqh - 32px)/3.2)}}
@media(max-height:700px){.charenja-lead{font-size:18px;margin:0 0 4px}.charenja-lead small{font-size:12px}.charenja-hold .charenja-list{gap:12px 7px;padding:6px 0 0}.charenja-it{font-size:calc(var(--w)/10.6);height:min(var(--w)*1.82,(100cqh - 20px)/2)}.charenja-foot{margin-top:8px}.charenja-foot .btn{min-height:46px;padding:6px 14px}}
/* 吹き出し：押したカードのすぐ上（入らなければ下）に出る */
.charenja-tip{position:absolute;z-index:30;width:max-content;max-width:min(252px,calc(100% - 8px));padding:10px 13px 11px;border-radius:15px;background:#2f3640;color:#fff;box-shadow:0 6px 20px #3f547366;font-size:14px;line-height:1.45;font-weight:700;pointer-events:none;transform-origin:var(--x) 100%;animation:charenja-tp .2s cubic-bezier(.3,1.5,.5,1) both;transition:left .43s cubic-bezier(.4,0,.2,1),top .43s cubic-bezier(.4,0,.2,1)}.charenja-tip.dn{transform-origin:var(--x) 0}@keyframes charenja-tp{from{opacity:0;transform:scale(.6)}}
.charenja-tip::after{content:"";position:absolute;left:var(--x);bottom:-6px;width:14px;height:14px;margin-left:-7px;border-radius:3px;background:inherit;transform:rotate(45deg)}.charenja-tip.dn::after{bottom:auto;top:-6px}
.charenja-tip b{display:block;font-size:16px;font-weight:800}.charenja-tip span{display:inline-flex;align-items:center;gap:4px;margin:3px 0 5px;padding:1px 9px 1px 6px;border-radius:9px;background:var(--c);font-size:12px;font-weight:800}.charenja-tip svg{width:16px}.charenja-tip p{margin:0;line-break:strict;word-break:auto-phrase;text-wrap:pretty}
.charenja-k.see{box-shadow:0 0 0 3px #ea7751}
/* えらぶ札の板：試合の下半分にせり上がる */
.charenja-ask{position:absolute;left:-6px;right:-6px;bottom:-6px;z-index:35;height:min(62%,470px);display:flex;flex-direction:column;padding:16px 12px 12px;border-radius:26px;background:#f2f6fa;box-shadow:0 -2px 3px #3f547322,0 -12px 34px #3f547355;animation:charenja-up .32s cubic-bezier(.2,.9,.3,1) both}.charenja-ask.bye{animation:charenja-dn .2s ease-in both}@keyframes charenja-up{from{transform:translateY(105%)}}@keyframes charenja-dn{to{transform:translateY(105%)}}
.charenja-ask .charenja-hold .charenja-list.two{--w:min((100cqw - 30px)/3,(100cqh - 24px)/1.62,150px);align-content:center;justify-content:center;height:100%;gap:14px 8px;padding:12px 6px 6px}.charenja-ask.many .charenja-hold .charenja-list.two{--w:min((100cqw - 32px)/3.2,118px);align-content:flex-start}
.charenja-it.ord{transform:translateY(-6px);box-shadow:0 0 0 4px #2b93a3,0 .7em 1.3em #3f547344}.charenja-bd{position:absolute;left:50%;top:40%;z-index:3;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#2b93a3;color:#fff;box-shadow:0 0 0 3px #fff,0 4px 10px #3f547366;font-style:normal;font-size:25px;font-weight:900;line-height:46px;animation:charenja-tp .2s cubic-bezier(.3,1.5,.5,1) both;transform-origin:center}
.charenja-it.low>*{opacity:.4}.charenja-it.low::after{content:"底へ";position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);padding:.15em .7em;border-radius:.5em;background:#2f3640;color:#fff;font-size:1.5em;white-space:nowrap}
/* 山をえらぶ */
.charenja-plan{flex:1;display:flex;gap:18px;align-items:center;justify-content:center}.charenja-plan button{width:min(44%,190px);color:#2f3640;text-align:center}.charenja-plan b{display:block;margin-top:20px;font-size:19px}.charenja-plan small{font-size:13px;font-weight:700;color:var(--sub)}
.charenja-bk{background:#4b5570 radial-gradient(circle at 50% 50%,#ffffff24 0 34%,#0000 35%);border:.5em solid #fff;border-radius:1em;display:grid;place-items:center;color:#fff;font-weight:900}
.charenja-plan em{position:relative;display:grid;width:min(100%,132px);aspect-ratio:2/3;margin:auto;font-style:normal;font-size:12px;box-shadow:0 1px 3px #3f547366,5px 5px 0 -1px #fff,5px 5px 3px #3f547344,10px 10px 0 -2px #fff,10px 10px 8px #3f547344;transition:transform .15s}.charenja-plan em span{font-size:58px;line-height:1}.charenja-plan button:active em{transform:translateY(-6px)}
.charenja-tr{display:flex;gap:3px;flex:1;justify-content:flex-end}.charenja-tr i{font-style:normal;width:20px;height:20px;border-radius:50%;background:#f2c55c;color:#5b430c;font-size:12px;font-weight:900;display:grid;place-items:center}
.charenja-wait{flex:1;display:flex;flex-direction:column;justify-content:center}.charenja-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.charenja-chips>div{background:#ffffff80;border-radius:14px;padding:8px 10px;transition:background .25s}.charenja-chips>.ok{background:#fff;box-shadow:var(--sh)}
.charenja-same{flex:1;height:50px;display:grid;place-items:center;font-size:14px;font-weight:800;color:var(--sub)}
/* 試合 */
.charenja-side{flex:none}.charenja-who{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:800;min-height:34px}
.charenja-bench{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;height:clamp(66px,11vh,84px)}
.charenja-slot{border-radius:9px;border:2px dashed #b9c5d1}.charenja-slot.f{border:0;height:100%}
.charenja-field{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:2px;margin:7px 0}
.charenja-lane{flex:1;min-height:0;max-height:190px;display:flex;align-items:center;gap:10px;background:#ffffff8c;border-radius:18px;padding:7px 10px;transition:background .25s}
.charenja-lane.def{background:#f8e3b8}
.charenja-cards{flex:1;min-width:0;display:flex;align-items:center;height:100%;padding-left:2px;perspective:700px}
.charenja-c{margin-left:var(--ov,5px)}.charenja-c:not(.m) img{margin-bottom:.45em}.charenja-c:first-child{margin-left:0}.charenja-c.pile{box-shadow:3px 3px 0 -1px #fff,3px 3px 2px #3f547355,6px 6px 0 -2px #fff,6px 6px 7px #3f547355}
.charenja-c s{display:none}.charenja-c.in s{display:grid;position:absolute;inset:0;z-index:3;animation:charenja-of .42s both}.charenja-c.in{animation:charenja-fl .42s cubic-bezier(.3,.8,.4,1) both}
@keyframes charenja-fl{0%{transform:translate(70px,var(--dy,20px)) rotateY(180deg) scale(.86);opacity:0}25%{opacity:1}100%{transform:none}}@keyframes charenja-of{0%,49%{opacity:1}50%,100%{opacity:0}}
.charenja-num{width:70px;flex:none;text-align:center;font-weight:800;font-size:13px;line-height:1.1}.charenja-num b{display:block;font-size:40px;font-weight:900;line-height:1.05}
.charenja-num svg{width:19px;height:19px;vertical-align:-4px;margin-right:2px}
.charenja-say{flex:none;text-align:center;font-weight:800;font-size:15px;line-height:1.35;height:43px;display:grid;place-items:center}
.charenja-say small{font-weight:700;font-size:12.5px;color:var(--sub)}
.charenja-bub{position:absolute;bottom:30%;border-radius:50%;border:3px solid #f2c55c;pointer-events:none;animation:charenja-b 1.3s ease-out both}
@keyframes charenja-b{0%{opacity:0;transform:translateY(40px) scale(.5)}30%{opacity:.9}100%{opacity:0;transform:translateY(-260px)}}
.charenja-rk{display:flex;align-items:center;gap:10px;background:#fff;box-shadow:var(--sh);border-radius:15px;padding:5px 12px;min-height:46px;font-weight:800}.charenja-rk.me{background:#fbe3da}
.charenja-rk em{font-style:normal;width:1.2em;font-size:17px}.charenja-rk small{font-size:13px;color:var(--sub)}.charenja-rk u{text-decoration:none;font-size:19px;width:2.4em;text-align:right}
`;
/* カード。段|名前|絵の番号（img/charenja/）|力|枚数|効果。効果の文は自作で、FX から作る */
const FX={
 // めくった時に決まる力（守っている間も続く）
 p1:v=>`めくった時、控えに力1のカードがあれば ${sg(v)}`,p3:v=>`めくった時、控えの力3のカード1枚ごとに ${sg(v)}`,noC:v=>`めくった時、控えに「都市」のカードがなければ ${sg(v)}`,
 has:(v,c)=>`めくった時、控えに「${c.set}」のカードがあれば ${sg(v)}`,per:(v,c)=>`めくった時、控えの「${c.set}」のカード1枚ごとに ${sg(v)}`,kinds:v=>`めくった時、控えにある仲間の種類1つごとに ${sg(v)}`,
 empty:v=>`めくった時、控えの空き1枠ごとに ${sg(v)}`,low:v=>`めくった時、山の残りが1枚以下なら ${sg(v)}`,
 // 攻め・守りの間だけの力
 at:v=>`攻めの間 ${sg(v)}`,foeT:v=>`攻めの間、相手の勝ち星1つごとに ${sg(v)}`,df:v=>`守っている間 ${sg(v)}`,dfE:v=>`守っている間、控えの空き1枠ごとに ${sg(v)}`,
 // 控えにある間
 aFam:(v,c)=>`控えにある間、「${c.set}」のカード ${sg(v)}`,aCity:v=>`控えにある間、「都市」のカード ${sg(v)}`,aFamA:(v,c)=>`控えにある間、攻める「${c.set}」のカード ${sg(v)}`,a2:v=>`控えにある間、力2のカード ${sg(v)}`,a1A:v=>`控えにある間、攻める力1のカード ${sg(v)}`,aA:v=>`控えにある間、攻めるカード ${sg(v)}`,aD:v=>`控えにある間、守るカード ${sg(v)}`,
 // めくった時の出来事
 look2:()=>'めくると、山の上2枚を見て1枚を上、1枚を底へ',sort3:()=>'めくると、山の上3枚を好きな順に並べる',sink:()=>'めくると、山から1枚えらんで底へ',out:v=>`めくると、控えを${v}枚まで使い終わりへ`,out3:()=>'めくると、控えの力3以下を1枚まで使い終わりへ',
 star:()=>'めくると、控えの新入りを2枚まで山の上へ',back2:()=>'めくると、控えの力2のカードを1枚、山の上へ',backB:()=>'めくると、控えの強さBのカードを1枚、山の上へ',ghost:()=>'めくると、相手の山の一番上を使い終わりへ',siren:()=>'めくると、相手の控えを1枚、使い終わりへできる',
 ufo:()=>'めくると、強さAのカードを2枚もらい、山の底へ',vil:()=>'めくると、強さAのカードを1枚もらい、山の上へ',holo:()=>'めくると、相手は強さBのカードを1枚もらい、山の上へ',sub:()=>'めくると、自分の山の一番下を使い終わりへ',
 fanL:v=>`めくった時、山の残りが1枚以下なら おまけ ${sg(v)}点`,fanT:v=>`めくった時、自分の勝ち星が3つ以下なら おまけ ${sg(v)}点`,
 // 旗を取った時・奪われた時
 fan:v=>`旗を取ると、おまけ ${sg(v)}点`,cow:()=>'旗を取ると、相手の山の一番上を相手の控えへ',
 pod:()=>'旗を奪われるとお別れ。強さBを1枚もらう（次の試合から使える）',seer:()=>'旗を奪われると、山から1枚えらんで一番上へ',nextA:v=>`旗を奪われると、次にめくるカードは攻めの間 ${sg(v)}`,pilot:()=>'旗を奪われると、山の上2枚を見て1枚を上、1枚を底へ',prince:()=>'旗を奪われると、控えに行かず使い終わりへ',
 // もらう時
 shape:()=>'もらう時、デッキのカード1枚と別れると、もう1枚もらえる',geek:()=>'もらう時、デッキの「宇宙」のカード2枚と別れると、もう1枚もらえる',clone:v=>`もらう時、おまけ ${sg(v)}点`};
const sg=v=>(v<0?'−':'+')+Math.abs(v);
const SETS={
都市:['#66788f',`S|新入り|1|1|3|
S|タレント|2|2|1|
S|犬|3|3|1|
S|チャンピオン|4|4|1|
A|レポーター|6|2|4|look2
A|タレント|2|2|3|
B|マスコット|5|2|4|kinds1
B|犬|3|3|3|
C|遠征バス|7|6|4|fanT2
C|チャンピオン|4|4|2|`],
城:['#8658b8',`A|道化|8|1|4|p13
A|馬小屋小僧|9|2|4|p31
A|隠者|14|2|4|noC2
A|豚|10|3|3|
B|騎士|11|3|4|foeT1
B|鍛冶屋|12|3|4|aCity1
B|ソーサラー|15|4|4|out3
B|馬|16|5|3|
C|吟遊詩人|17|4|4|aA1
C|王子|13|5|4|prince
C|ドラゴン|18|7|2|`],
遊園地:['#d9851c',`A|ピエロ|19|1|4|fan2
A|曲芸師|26|2|4|sort3
A|売り子|20|2|4|aFam1
A|ポニー|21|3|3|
B|パントマイマー|27|1|4|empty1
B|預言者|22|4|4|seer
B|花火師|28|4|4|fanL2
B|ゴムのアヒルちゃん|23|5|3|
C|手品師|29|5|4|dfE1
C|バンパーカー|24|6|4|sort3
C|テディベア|25|7|2|`],
お化け屋敷:['#3f4a78',`A|執事|30|1|4|out2
A|ガイコツ|32|2|8|df1
A|蜘蛛|33|3|3|
B|幽霊|34|1|4|ghost
B|ティーンエイジャー|35|2|4|per1
B|ネクロマンサー|31|3|4|back2
B|コウモリ|36|5|3|
C|吸血鬼|38|4|4|backB
C|掃除機|37|5|4|out2
C|人狼|39|7|2|`],
映画スタジオ:['#cf4668',`A|メイクさん|44|1|4|a1A2
A|ギャング|45|2|4|at2
A|映画スター|46|2|4|star
A|猫|47|3|3|
B|カウボーイ|48|3|4|cow
B|コミックのキャラ|40|4|4|nextA2
B|監督|41|4|4|aFamA1
B|ライオン|49|5|3|
C|ヒロイン|42|5|4|fan3
C|ティラノサウルス|50|7|2|
C|ヴィラン|43|10|4|vil`],
難破船:['#17857f',`A|人魚|51|1|4|has3
A|船乗り|52|2|4|sink
A|お宝|53|2|4|df2
A|オウム|54|3|3|
B|コック|55|2|4|aD1
B|ライフガード|56|4|4|low2
B|水先案内人|57|4|4|pilot
B|サメ|58|5|3|
C|セイレーン|59|6|4|siren
C|クラーケン|60|7|2|
C|潜水艦|61|9|4|sub`],
宇宙:['#2f78c4',`A|救出ポッド|62|1|4|pod
A|シェイプシフター|64|2|4|shape
A|人工知能|63|2|3|a21
A|牛|65|3|3|
B|楽隊|66|3|4|aFam1
B|UFO|67|3|4|ufo
B|クローン|68|4|5|clone1
B|エイリアン|69|5|3|
C|ホログラム|70|4|4|holo
C|SFオタク|71|6|4|geek
C|スライム|72|7|2|`]};
/* 仲間の紋章（--k は抜きの色） */
const MARK={都市:'<path d="M8 42V20H20V42ZM22 42V8H34V42ZM36 42V24H44V42Z"/><path d="M12 25h4M12 31h4M26 14h4M26 20h4M26 26h4M39 30h2" stroke="var(--k)" stroke-width="3"/>',城:'<path d="M7 42V14H13V19H18V14H22V8H28V14H32V19H37V14H43V42H30V34A5 5 0 0 0 20 34V42Z"/>',遊園地:'<circle cx="25" cy="21" r="14" fill="none" stroke="currentColor" stroke-width="4"/><path d="M25 7V35M11 21H39M15 11L35 31M35 11L15 31" stroke="currentColor" stroke-width="2.6"/><circle cx="25" cy="21" r="4"/><path d="M25 21L15 44H35Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>',お化け屋敷:'<path d="M10 44V22A15 15 0 0 1 40 22V44L35 39 30 44 25 39 20 44 15 39Z"/><circle cx="19.500" cy="23" r="3.400" fill="var(--k)"/><circle cx="30.500" cy="23" r="3.400" fill="var(--k)"/>',映画スタジオ:'<path d="M7 20H43V42H7Z"/><path d="M6 17L42 7 43.500 12.500 8 22Z"/><path d="M14 13.500l5 5M23 11l5 5M32 8.500l5 5" stroke="var(--k)" stroke-width="3"/><path d="M21 26L31 31 21 36Z" fill="var(--k)"/>',難破船:'<circle cx="25" cy="10" r="4.500" fill="none" stroke="currentColor" stroke-width="4"/><path d="M25 15V42M16 21H34M8 29Q10 42 25 43 40 42 42 29" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',宇宙:'<circle cx="25" cy="25" r="12"/><ellipse cx="25" cy="25" rx="21" ry="6.500" fill="none" stroke="currentColor" stroke-width="3.600" transform="rotate(-20 25 25)"/>'};
/* C[鍵]。初期カードは鍵の頭に「初」を付けて山のカードと区別し、控えでは同じ名前 n として1枠に重なる */
const C={},FK=Object.keys(FX).sort((a,b)=>b.length-a.length);
for(const s in SETS)SETS[s][1].split('\n').forEach(l=>{const [lv,n,ic,p,q,f]=l.split('|'),st=lv=='S',fx=f&&FK.find(k=>f.startsWith(k)&&/^\d?$/.test(f.slice(k.length)))||'';
 C[st?'初'+n:n]={n,ic:ic.padStart(2,'0'),lv:st?'0':lv,set:s,p:+p,q:st?0:+q,s:st?+q:0,fx,v:+(f.slice(fx.length)||1)}});
const setText=k=>{const c=C[k];c.t=c.fx?FX[c.fx](c.v,c):'効果なし'};for(const k in C)setText(k);
const START=Object.keys(C).flatMap(k=>Array(C[k].s).fill(k));
/* 回ごとの選べる山と枚数。勝ち点は回ごとに4枚（2〜10点） */
const PLAN=[[['A',2]],[['A',2]],[['A',2],['B',1]],[['B',2]],[['B',2],['C',1]],[['B',2],['C',1]],[['C',2]]];
const TRO=[[2,2,2,3],[2,2,3,3],[3,3,4,4],[5,5,6,6],[6,6,6,7],[7,7,7,8],[9,9,10,10]],FANS=40,LEAD=11;
/* U：CPUの考えと飾りの乱数（ctx.u）。進行の乱数は引数 g で渡す（全員の端末で同じになる ctx の rnd・shuffle） */
let U=null;const R=n=>U.rnd(n);
/* ---- 試合 ---- ex=使い終わり / lost=別れたカード（試合の後もデッキから消える）/ gain=もらったカード（試合の後もデッキに残る）/ src=山から順にもらうカード */
const mk=k=>({k,up:0,fix:0,v:0});
const newMatch=(a,b,first,ta=0,tb=0,bank=FANS,g=U,src=null)=>({s:[a,b].map((d,i)=>({deck:g.shuffle(d).map(mk),bench:[],ex:[],lost:[],gain:[],tr:i?tb:ta,fan:0})),hold:first??g.rnd(2),stack:[],atk:[],sum:0,win:null,flips:0,bank,src,use:{A:0,B:0}});
const FLAT={A:[],B:[]};for(const k in C)if(FLAT[C[k].lv])for(let i=0;i<C[k].q;i++)FLAT[C[k].lv].push(k);
const fromPile=(S,l)=>{if(!S.src)return FLAT[l][R(FLAT[l].length)];const k=S.src[l][S.use[l]];if(k)S.use[l]++;return k};
const cards=A=>A.bench.flatMap(b=>b.c);
/* 控えのカードがくれる力 */
function aura(A,k,d){let n=0;const o=C[k];for(const b of A.bench)for(const x of b.c){const f=C[x.k],v=f.v;switch(f.fx){case'aFam':if(o.set==f.set)n+=v;break;case'aCity':if(o.set=='都市')n+=v;break;case'aFamA':if(!d&&o.set==f.set)n+=v;break;case'a2':if(o.p==2)n+=v;break;case'a1A':if(!d&&o.p==1)n+=v;break;case'aA':if(!d)n+=v;break;case'aD':if(d)n+=v}}return n}
const isAura=k=>/^a(Fam|City|2|1A|A|D)/.test(C[k].fx);
const pow=(S,s,c,d)=>{const o=C[c.k],A=S.s[s];return Math.max(0,o.p+c.fix+(d?0:c.up)+aura(A,c.k,d)+(o.fx=='at'&&!d?o.v:o.fx=='foeT'&&!d?o.v*S.s[1-s].tr:o.fx=='df'&&d?o.v:o.fx=='dfE'&&d?o.v*(6-A.bench.length):0))};
const defPow=S=>S.stack.length?pow(S,S.hold,S.stack[S.stack.length-1],true):0;
/* めくった時に決まる力 */
function fixed(A,c){const o=C[c.k],v=o.v,b=cards(A);switch(o.fx){case'p1':return b.some(x=>C[x.k].p==1)?v:0;case'p3':return v*b.filter(x=>C[x.k].p==3).length;case'noC':return b.some(x=>C[x.k].set=='都市')?0:v;case'has':return b.some(x=>C[x.k].set==o.set)?v:0;case'per':return v*b.filter(x=>C[x.k].set==o.set).length;case'kinds':return v*new Set(b.map(x=>C[x.k].set)).size;case'empty':return v*(6-A.bench.length);case'low':return A.deck.length<=1?v:0}return 0}
const clean=c=>{c.up=0;c.fix=0;return c};
const worth=(x,n)=>(isAura(x.k)?30:0)+n*3+C[x.k].p/10;
/* 控えから1枚抜く */
const out1=(A,x)=>{const b=A.bench.find(b=>b.c.includes(x));b.c.splice(b.c.indexOf(x),1);if(!b.c.length)A.bench.splice(A.bench.indexOf(b),1);return clean(x)};
/* 控えへ置く。入る枠がなければ false */
const seat=(A,c)=>{let b=A.bench.find(x=>C[x.k].n==C[c.k].n);if(!b){if(A.bench.length>=6)return false;A.bench.push(b={k:c.k,c:[]})}b.c.push(clean(c));return true};
const addFan=(S,s,n)=>{n=Math.min(n,S.bank);S.bank-=n;S.s[s].fan+=n;return n};
const val=c=>C[c.k].p+c.up/2;
/* ---- 持ち主がえらぶ出来事 ---- a={s:えらぶ人,k:種類,xs:候補のカード,lo,hi:枚数}。答え v は候補の番号の並び。
   試合では人がえらぶ（S.live）。CPUの考えの中と、CPUの番では auto がえらぶ */
const ASK={look2:{t:'山の上に残す1枚をえらぶ',b:'えらばなかった方は山の底へ'},sort3:{t:'めくりたい順に押す',b:'1番が次にめくるカード'},sink:{t:'山の底へ送る1枚をえらぶ',b:'左上が次にめくるカード'},seer:{t:'山の一番上に置く1枚をえらぶ',b:'左上が次にめくるカード'},
 out:{t:'控えから使い終わりへ送る',b:'送ると控えの枠が空く'},star:{t:'控えの新入りを山の上へ戻す',b:'次からめくれる'},back:{t:'控えから山の上へ戻す1枚をえらぶ',b:'次にめくるカードになる'},siren:{t:'相手の控えを1枚、使い終わりへ',b:'外さなくてもよい'}};
function auto(S,a){const x=a.xs,ix=x.map((_,i)=>i),best=f=>ix.reduce((m,i)=>f(x[i])>f(x[m])?i:m,0);switch(a.k){
 case'look2':case'seer':return[best(val)];case'sink':return[best(c=>-val(c))];case'sort3':return ix.sort((i,j)=>val(x[j])-val(x[i]));
 case'out':{const bs=S.s[a.s].bench.map(b=>b.c.slice()),v=[];while(v.length<a.hi&&bs.filter(b=>b.length).length>2){let m=-1,w=1/0;for(const b of bs)for(const c of b){const i=x.indexOf(c);if(i<0||isAura(c.k))continue;const q=worth(c,b.length);if(q<w){w=q;m=i}}if(m<0)break;v.push(m);for(const b of bs){const i=b.indexOf(x[m]);if(i>=0)b.splice(i,1)}}return v}
 case'star':return ix.slice(0,a.hi);case'back':return[best(c=>C[c.k].p-(isAura(c.k)?100:0))];case'siren':{const l=ix.filter(i=>isAura(x[i].k));return l.length?[l.reduce((m,i)=>C[x[i].k].p>C[x[m].k].p?i:m)]:[]}}return[]}
/* 答えを当てはめる。おかしな値は、どの端末でも auto の答えに直す。no＝起きたこと（{m:持ち主だけ,p:ほかの人} は山の中身を見せない文） */
function apply(S,a,v,no){const A=S.s[a.s],D=S.s[1-a.s],x=a.xs;if(!Array.isArray(v)||v.length<a.lo||v.length>a.hi||new Set(v).size!=v.length||v.some(i=>!Number.isInteger(i)||i<0||i>=x.length))v=auto(S,a);
 const g=v.map(i=>x[i]),nm=g.map(c=>C[c.k].n),dk=A.deck,off=c=>dk.splice(dk.indexOf(c),1)[0];switch(a.k){
 case'look2':{const u=x.find(c=>c!=g[0]);off(u);dk.push(u);no.push({m:`山の上に${nm[0]}、底に${C[u.k].n}`,p:'山の上2枚を見て、1枚を底へ'});break}
 case'sort3':dk.splice(0,x.length,...g);no.push({m:`山の上：${nm.join(' → ')}`,p:`山の上${x.length}枚を並べ替えた`});break;
 case'sink':dk.push(off(g[0]));no.push({m:nm[0]+'を山の底へ',p:'山の1枚を底へ送った'});break;
 case'seer':dk.unshift(off(g[0]));no.push({m:nm[0]+'を山の一番上へ',p:'山の1枚を一番上へ置いた'});break;
 case'out':g.forEach(c=>A.ex.push(out1(A,c)));no.push(g.length?`控えの${nm.join('・')}を使い終わりへ`:'控えはそのまま');break;
 case'star':g.forEach(c=>dk.unshift(out1(A,c)));no.push(g.length?`新入り${g.length}枚を山の上へ`:'控えはそのまま');break;
 case'back':dk.unshift(out1(A,g[0]));no.push(nm[0]+'を山の上へ');break;
 case'siren':g.forEach(c=>D.ex.push(out1(D,c)));no.push(g.length?`相手の控えの${nm[0]}を外した`:'相手の控えはそのまま')}}
/* えらぶ所。選びようがない時（候補なし・どれも同じ）は聞かずに進む */
function want(S,s,k,xs,lo,hi,no,next){hi=Math.min(hi,xs.length);if(!hi||k=='look2'&&xs.length<2||k!='out'&&k!='star'&&k!='siren'&&xs.length<2&&k!='back')return next();const a={s,k,xs,lo:Math.min(lo,hi),hi};
 if(!S.live||a.lo==hi&&xs.every(c=>c.k==xs[0].k&&c.up==xs[0].up)){apply(S,a,auto(S,a),no);return next()}S.ask=a;S.next=next}
/* めくった時の出来事。終わったら next。えらぶ所があれば S.ask に入れて、答えを待つ */
function reveal(S,s,c,no,next){const A=S.s[s],D=S.s[1-s],o=C[c.k],v=o.v;c.fix=fixed(A,c);switch(o.fx){
 case'look2':return want(S,s,'look2',A.deck.slice(0,2),1,1,no,next);
 case'sort3':return want(S,s,'sort3',A.deck.slice(0,3),3,3,no,next);
 case'sink':return want(S,s,'sink',A.deck.slice(),1,1,no,next);
 case'out':return want(S,s,'out',cards(A),0,v,no,next);case'out3':return want(S,s,'out',cards(A).filter(x=>C[x.k].p<=3),0,1,no,next);
 case'star':return want(S,s,'star',cards(A).filter(x=>C[x.k].n=='新入り'),0,2,no,next);
 case'back2':return want(S,s,'back',cards(A).filter(x=>C[x.k].p==2),1,1,no,next);case'backB':return want(S,s,'back',cards(A).filter(x=>C[x.k].lv=='B'),1,1,no,next);
 case'siren':return want(S,s,'siren',cards(D),0,1,no,next);
 case'ghost':{const x=D.deck.shift();if(x){D.ex.push(clean(x));no.push(`相手の${C[x.k].n}を使い終わりへ`)}break}
 case'ufo':{let i=0;for(;i<2;i++){const k=fromPile(S,'A');if(!k)break;A.gain.push(k);A.deck.push(mk(k))}if(i)no.push(`強さAを${i}枚もらった`);break}
 case'vil':{const k=fromPile(S,'A');if(k){A.gain.push(k);A.deck.unshift(mk(k));no.push(C[k].n+'をもらった')}break}
 case'holo':{const k=fromPile(S,'B');if(k){D.gain.push(k);D.deck.unshift(mk(k));no.push(`相手は${C[k].n}をもらった`)}break}
 case'sub':{const x=A.deck.pop();if(x){A.ex.push(clean(x));no.push(C[x.k].n+'を使い終わりへ')}break}
 case'fanL':if(A.deck.length<=1&&addFan(S,s,v))no.push(`おまけ +${v}点`);break;
 case'fanT':if(A.tr<=3&&addFan(S,s,v))no.push(`おまけ +${v}点`)}next()}
const tally=S=>{const a=1-S.hold;S.sum=0;for(const c of S.atk){c.v=pow(S,a,c,false);S.sum+=c.v}};
/* 1手進める。返り値は起きたこと */
function step(S){
 if(S.win!=null)return{t:'end'};
 if(!S.stack.length){const s=S.hold,c=S.s[s].deck.shift(),no=[];if(!c){S.win=1-s;return{t:'end',s:1-s,why:'out'}}S.stack=[c];S.askBy=c.k;reveal(S,s,c,no,()=>{c.up=0});return{t:'open',s,c,no}}
 const h=S.hold,a=1-h,A=S.s[a],D=S.s[h];
 if(S.atk.length&&S.sum>=defPow(S)){
  const old=S.stack,top=old[old.length-1],no=[],tc=C[top.k],n=S.atk[S.atk.length-1],nc=C[n.k],e={t:'take',s:a,c:n,no},end=()=>{S.win=a;e.t='end';e.why='full'};
  S.stack=S.atk;S.atk=[];S.sum=0;S.hold=a;S.stack.forEach(c=>c.up=0);
  /* 奪われた側：旗のカードの効果 → カードを控えへ。入る枠がなければその場で負け */
  if(tc.fx=='pod'){D.lost.push(top.k);const k=fromPile(S,'B');if(k){D.gain.push(k);D.ex.push(mk(k))}no.push(`${tc.n}と別れ${k?`、${C[k].n}をもらった`:'た'}`)}
  if(tc.fx=='prince'){D.ex.push(clean(top));no.push(tc.n+'は使い終わりへ')}
  if(tc.fx=='nextA'&&D.deck.length){D.deck[0].up+=tc.v;no.push(`次のカードが ${sg(tc.v)}`)}
  const rest=()=>{
  for(let i=0;i<old.length;i++){const c=old[i];if(c==top&&(tc.fx=='pod'||tc.fx=='prince'))continue;if(!seat(D,c)){S.over=old.slice(i).filter(c=>c!=top||tc.fx!='pod'&&tc.fx!='prince');return end()}}
  /* 奪った側：旗を取ったカードの効果 */
  if(nc.fx=='fan'&&addFan(S,a,nc.v))no.push(`おまけ +${nc.v}点`);
  if(nc.fx=='cow'&&D.deck.length){const x=D.deck.shift();if(!seat(D,x)){S.over=[x];return end()}no.push(`相手の${C[x.k].n}が控えへ`)}
  };
  S.askBy=top.k;if(tc.fx=='seer')want(S,h,'seer',D.deck.slice(),1,1,no,rest);else if(tc.fx=='pilot')want(S,h,'look2',D.deck.slice(0,2),1,1,no,rest);else rest();
  return e}
 if(!A.deck.length){S.win=h;return{t:'end',s:h,why:'out'}}
 const c=A.deck.shift(),no=[];S.flips++;S.atk.push(c);S.askBy=c.k;reveal(S,a,c,no,()=>tally(S));if(S.ask)tally(S);return{t:'flip',s:a,c,no}}
const run=(S,see)=>{while(S.win==null){const e=step(S);if(see)see(S,e)}return S};
const sim=(a,b,f)=>run(newMatch(a,b,f)).win;
/* ---- 共有の山。都市＋残り6つの仲間から5つ＝220枚。取らないカード・外したカードは捨て場へ、足りなくなったら混ぜて山の下へ ---- */
const pools=(g=U)=>{const sets=['都市',...g.shuffle(Object.keys(SETS).slice(1)).slice(0,5)],P={sets,bank:FANS,pile:{},dis:{A:[],B:[],C:[]},flat:{A:[],B:[],C:[]},box:[]};
 for(const k in C)if(sets.includes(C[k].set))for(let i=0;i<C[k].q;i++)P.flat[C[k].lv].push(k);for(const l in P.flat)P.pile[l]=g.shuffle(P.flat[l]);return P};
const deal=(P,l,n=5,g=U)=>{if(P.pile[l].length<n){P.pile[l].push(...g.shuffle(P.dis[l]));P.dis[l]=[]}return P.pile[l].splice(0,n)};
/* 全員が同時に選べるように、席順で1枚ずつ、先に5枚、次に引き直し用の5枚を配っておく。used しなかった引き直し用は山の上へ戻す */
const dealAll=(P,ls,g=U)=>{const o=ls.map(()=>[]),pre=ls.map(()=>[]);for(const l of ['A','B','C']){const w=ls.flatMap((x,i)=>x==l?[i]:[]);if(w.length)for(const z of [o,pre])deal(P,l,5*w.length,g).forEach((k,i)=>z[w[i%w.length]].push(k))}return{o,pre}};
/* 引き直し。keep=手元に残す1枚（なければ-1）。山が足りない分は、いま捨てたカードから */
const redraw=(o,pre,keep)=>{const got=o.filter((_,i)=>i==keep),rest=o.filter((_,i)=>i!=keep),used=Math.min(rest.length,pre.length);return{got,used,cur:[...pre.slice(0,used),...rest.slice(0,rest.length-used)]}};
/* 選んだ結果をカードの山と手カードに反映する。おかしな値は、どの端末でも同じ安全な手に直す。返り値は使わなかった引き直し用のカード */
const has=(a,b)=>{const x=a.slice();return b.every(k=>{const i=x.indexOf(k);if(i<0)return false;x.splice(i,1);return true})};
function cutTo(P,p,all,d){d=Array.isArray(d)&&d.length&&has(all,d)?d:all;toss(P,less(all,d));p.deck=d.slice()}
/* もう1枚もらえるカード（シェイプシフター・SFオタク）の支払い。xs=[{by:カード,cut:[別れるカード]}]。払えない物は無かったことにする */
const need=k=>C[k].fx=='shape'?1:C[k].fx=='geek'?2:0;
function pay(deck,got,xs){let d=deck.slice(),n=0;const cut=[],left=got.slice();for(const x of Array.isArray(xs)?xs:[]){const i=x?left.indexOf(x.by):-1;if(i<0||!need(x.by)||!Array.isArray(x.cut)||x.cut.length!=need(x.by)||!has(d,x.cut)||C[x.by].fx=='geek'&&x.cut.some(k=>C[k].set!='宇宙'))continue;left.splice(i,1);d=less(d,x.cut);cut.push(...x.cut);n++}return{d,n,cut}}
function take(P,p,cap,o,pre,v){v=v&&typeof v=='object'?v:{};const re=!!v.re&&pre.length>0,z=re?redraw(o,pre,cap==2&&o[v.keep]?v.keep:-1):{got:[],used:0,cur:o};
 let pk=[...new Set(Array.isArray(v.pick)?v.pick:[])].filter(i=>z.cur[i]);const e=pay(p.deck,[...z.got,...pk.map(i=>z.cur[i])],v.xs);pk=pk.slice(0,cap+e.n-z.got.length);if(!pk.length&&!z.got.length)pk=[0];
 const got=[...z.got,...pk.map(i=>z.cur[i])];toss(P,less([...o,...pre.slice(0,z.used)],got));toss(P,e.cut);
 for(const k of got)if(C[k].fx=='clone'){const f=Math.min(C[k].v,P.bank);P.bank-=f;p.fan=(p.fan||0)+f}
 cutTo(P,p,[...e.d,...got],v.deck);return pre.slice(z.used)}
/* 試合の用意。同じ回の M 試合は同時に進むので、もらうカードの山とおまけの点を、m番目の試合の分に分けておく */
const lot=(l,m,M)=>l.filter((_,i)=>i%M==m);
function arm(P,a,b,first,g,m=0,M=1){if(!m)for(const l of ['A','B'])if(P.pile[l].length<40){P.pile[l].push(...g.shuffle(P.dis[l]));P.dis[l]=[]}return newMatch(a.deck,b.deck,first,a.tro.length,b.tro.length,Math.floor(P.bank/M)+(m<P.bank%M?1:0),g,{A:lot(P.pile.A,m,M),B:lot(P.pile.B,m,M)})}
/* 試合の後。もらったカードはデッキに残り、別れたカードは捨て場へ */
function done(P,Ss,prs){const M=Ss.length;P.bank=Ss.reduce((n,S)=>n+S.bank,0);for(const l of ['A','B'])P.pile[l]=P.pile[l].filter((_,i)=>Math.floor(i/M)>=Ss[i%M].use[l]);Ss.forEach((S,m)=>prs[m].forEach((p,i)=>{const x=S.s[i];p.fan+=x.fan;p.deck=less([...p.deck,...x.gain],x.lost);toss(P,x.lost)}))}
const toss=(P,ks)=>ks.forEach(k=>C[k].lv=='0'?P.box.push(k):P.dis[C[k].lv].push(k));
const less=(a,b)=>{const x=a.slice();b.forEach(k=>x.splice(x.indexOf(k),1));return x}; // a から b を引いた残り
/* ---- CPUの頭：自分のカードだけを見て、ありそうな相手と頭の中で試す ---- */
const names=d=>new Set(d.map(k=>C[k].n)).size;
function typical(P,r){let d=U.shuffle(START).slice(0,Math.max(0,5-r));for(let i=0;i<=r;i++){const [l,n]=PLAN[i][R(PLAN[i].length)];for(let j=0;j<n;j++)d.push(P.flat[l][R(P.flat[l].length)])}
 while(names(d)>8)d.splice(d.indexOf(d.reduce((m,k)=>C[k].p<C[m].p?k:m)),1);return d}
/* 勝率＋おまけの点の値打ち（この先の勝ち星の平均点で割る） */
const rate=(d,refs,n,r=3,tr=0)=>{let w=0;const z=[5.5,6,6.7,7.3,8,8.5,9.5][Math.min(r,6)];for(let i=0;i<n;i++){const S=run(newMatch(d,refs[i%refs.length],i&1,tr,r-tr>0?r>>1:0));w+=(S.win==0)+(S.s[0].fan-S.s[1].fan*.3)/z}return w/n};
function prunes(d){const out=[d];let x=d.slice();for(let i=0;i<6&&names(x)>3;i++){const c={};x.forEach(k=>c[k]=(c[k]||0)+1);
 const v=k=>C[k].p+c[k]*1.5+(C[k].lv=='0'?-3:0)+(isAura(k)?2:0)+(C[k].fx?1:0);const m=x.reduce((a,b)=>v(b)<v(a)?b:a);x=x.filter(k=>k!=m);out.push(x)}return out}
const bestCut=(d,refs,n,r,tr)=>{let b=null;prunes(d).forEach(p=>{const v=rate(p,refs,n,r,tr);if(!b||v>b.r)b={deck:p,r:v}});return b};
function think(refs,deck,offer,cap,r,q=1,tr=0){const c=[],add=i=>{const d=[...deck,...i.map(j=>offer[j])],p=prunes(d).find(x=>names(x)<=7)||d;c.push({i,d,r:rate(p,refs,Math.ceil(24*q),r,tr)})};
 const luck=x=>x.i.reduce((a,i)=>a+(need(offer[i])==1?.05:0),0);
 for(let i=0;i<offer.length;i++)if(cap==1)add([i]);else for(let j=i+1;j<offer.length;j++)add([i,j]);
 c.forEach(x=>x.r+=luck(x));c.sort((a,b)=>b.r-a.r);let best=null;c.slice(0,3).forEach(x=>{const b=bestCut(x.d,refs,Math.ceil(36*q),r,tr);if(!best||b.r>best.r)best={i:x.i,...b}});
 const s=offer.map((_,i)=>{const z=c.filter(x=>x.i.includes(i));return z.reduce((a,x)=>a+x.r,0)/z.length});best.one=s.indexOf(Math.max(...s));return best}
/* 強さ：3つよい=よく試す。2ふつう=少しだけ試す。1よわい=数字の大きさと好みで選び、カードをあまり外さない */
const Q={2:.5,3:1.5};
function cpuPlan(P,deck,r,lv,tr=0){const n=PLAN[r].length;if(n<2)return 0;if(lv<2)return R(n);const q=Q[lv],refs=Array.from({length:12},()=>typical(P,r));let op=0,m=-1;
 PLAN[r].forEach((o,i)=>{let t=0;const f=P.flat[o[0]];for(let h=0;h<4;h++){let b=0;for(let j=0;j<3;j++){const d=[...deck,...Array.from({length:o[1]},()=>f[R(f.length)])],p=prunes(d).find(x=>names(x)<=7)||d;b=Math.max(b,rate(p,refs,Math.ceil(16*q),r,tr))}t+=b}if(t>m){m=t;op=i}});return op}
/* 自分に配られた5枚を見て決める。引き直し用のカードは、引き直すと決めてから見る。返り値 {re,keep,pick,deck} */
function cpuPick(P,deck,r,cap,o,pre,lv,tr=0){
 if(lv==1){const pick=o.map((k,i)=>[C[k].p+U.random()*9,i]).sort((a,b)=>b[0]-a[0]).slice(0,cap).map(x=>x[1]);let d=[...deck,...pick.map(i=>o[i])];while(names(d)>9){const m=d.reduce((m,k)=>C[k].p<C[m].p?k:m);d=d.filter(k=>k!=m)}return{re:0,keep:-1,pick,deck:d}}
 const q=Q[lv],refs=Array.from({length:12},()=>typical(P,r));let b=think(refs,deck,o,cap,r,q,tr),re=0,keep=-1,got=[],cur=o;
 if(b.r<.5&&pre.length){re=1;if(cap==2)keep=b.one;({got,cur}=redraw(o,pre,keep));b=think(refs,[...deck,...got],cur,cap-got.length,r,q,tr)} // 引き直しは1回だけ。2枚もらえる回は1枚を手元に残せる
 const pick=b.i.slice(),xs=[];let d=deck.slice();for(let i=0;i<pick.length;i++){const k=cur[pick[i]],n=need(k);if(!n)continue;const w=d.filter(x=>n==1||C[x].set=='宇宙').sort((x,y)=>C[x].p-C[y].p||(C[x].lv=='0'?-1:1)).slice(0,n),rest=cur.map((_,j)=>j).filter(j=>!pick.includes(j)).sort((x,y)=>C[cur[y]].p-C[cur[x]].p);
  if(w.length==n&&rest.length&&w.every(x=>C[x].p<=2+(n==2))){xs.push({by:k,cut:w});d=less(d,w);pick.push(rest[0])}}
 return xs.length?{re,keep,pick,xs,deck:bestCut([...d,...got,...pick.map(i=>cur[i])],refs,Math.ceil(36*q),r,tr).deck}:{re,keep,pick:b.i,deck:b.deck}}
const cpuCut=(P,d,lv,tr)=>lv==1?d:bestCut(d,Array.from({length:12},()=>typical(P,6)),Math.ceil(40*Q[lv]),6,tr).deck;
/* ひとり分を続けて行う（カードの強さの点検用） */
function cpuTurn(P,deck,r,lv,tr=0,log){const [l,cap]=PLAN[r][cpuPlan(P,deck,r,lv,tr)],{o,pre}=dealAll(P,[l]),v=cpuPick(P,deck,r,cap,o[0],pre[0],lv,tr),z=v.re?redraw(o[0],pre[0],v.keep):{got:[],used:0,cur:o[0]},p={deck};if(log)log([...o[0],...pre[0].slice(0,z.used)],[...z.got,...v.pick.map(i=>z.cur[i])],l);P.pile[l].unshift(...take(P,p,cap,o[0],pre[0],v));return p.deck}
function pairs(n,r){const a=[...Array(n).keys()],k=r%(n-1),z=a.slice(1),y=[0,...z.slice(k),...z.slice(0,k)],o=[];for(let i=0;i<n/2;i++)o.push([y[i],y[n-1-i]]);return o}
/* 点＝勝ち星の裏の点＋おまけ。同点は勝ち星の数、次に一番あとの回の勝ち星 */
const pts=p=>p.tro.reduce((s,t)=>s+t.v,0)+p.fan,lastT=p=>p.tro.length?p.tro[p.tro.length-1].r:-1;
const rankOf=ps=>ps.slice().sort((a,b)=>pts(b)-pts(a)||b.tro.length-a.tro.length||lastT(b)-lastT(a)||a.i-b.i);
/* 先に旗を持つのは、一番あとの回の勝ち星を持つ方。同じなら半々 */
const starter=(x,y,g=U)=>lastT(x)==lastT(y)?g.rnd(2):lastT(x)>lastT(y)?0:1;

const PC=['#ea7751','#2b93a3','#8877bc','#4a515c','#c4648a','#d29a2e','#5b87c5','#6d9b62'];
const FLAG='<svg viewBox="0 0 20 20"><path d="M4 1V19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M5 2L18 6.5 5 11Z" fill="var(--gold)"/></svg>';
SEA.add({id:'charenja',name:'チャーレンジャーズ！',kind:'card',icon:'shark',color:'var(--teal)',people:'1〜8人',min:2,max:8,total:4,ok:n=>n%2==0,
rules:['全7回戦。毎回、全員が同時に5枚の中から1〜2枚もらい、いらないカードを外してから1対1で戦います。引き直しは1回だけ。','カードは自動でめくられ、力の合計が守りのカードと同じか上になるまでめくり、旗を奪います。守りの力は一番上の1枚だけ。','山の並べ替えや、控えから外すカードなど、えらぶ効果が出ると試合が止まります。自分のカードなら、自分でえらびます。','旗を奪われた側のカードは控えへ。控えは6枠で、同じ名前は1枠に重なります。入る枠がないと負け。','山が尽きて旗を奪えないときも負け。勝つと勝ち星を1つもらえます。','勝ち星の点は2〜10点で、後の回ほど大きい。4人以上では相手の点は最後まで見えません。','最後は点の上位2人が決勝で戦い、勝った方が優勝。2人のときは決勝なしで、11点差がついたら終わり。'],
_t:{C,SETS,START,PLAN,TRO,FANS,setText,newMatch,step,run,sim,auto,apply,typical,think,cpuTurn,cpuPlan,cpuPick,dealAll,take,pay,arm,done,cards,seat,pow,mk,use:g=>U=g,pools,deal,toss,less,pairs,pts,lastT,rankOf,starter,defPow,rate,prunes,bestCut},
async start(ctx){
U=ctx.u;const {root,el,plHTML,sfx}=ctx,n=ctx.n,ps=ctx.players().map(p=>({...p,color:PC[p.i%8],deck:START.slice(),tro:[],fan:0})),me=ps[ctx.me],P=pools(ctx),TR=TRO.map(ctx.shuffle),open=n==2;
const quick=()=>ctx.auto||ctx.ff; // 試験中と、開き直して追いつく間は、見せる所を飛ばす
const probe=(k,d)=>ctx.probe&&ctx.probe(k,d);ctx.debug={P,ps,TR,get bank(){return P.bank}};
root.innerHTML=`<style id="css-charenja">${CSS}</style>`;const box=el('<div class="lite" style="flex:1;min-height:0;display:flex;flex-direction:column;position:relative"></div>');root.append(box);
const until=f=>new Promise(f),nm=k=>C[k].n,face=k=>`<img src="img/charenja/${C[k].ic}.webp?v=12300230" alt="" draggable="false">`,mark=k=>`<svg viewBox="0 0 50 50" fill="currentColor" style="--k:${SETS[C[k].set][0]}" aria-hidden="true">${MARK[C[k].set]}</svg>`;
/* カード1枚。o={tag,cls,at,p:力,n:枚数のカード,fx:効果も書く,mini:小さい形} */
const card=(k,o={})=>{const c=C[k],n=c.n.length>7?'l':c.n.length>6?'s':'',t=o.tag||'div',q=o.n?`<u>${o.n}</u>`:'',m=o.mini;return `<${t} class="charenja-k ${m?'m':''} ${o.cls||''}" ${o.at||''} data-k="${k}" aria-label="${c.n}（${c.set}）力${o.p??c.p}" style="--c:${SETS[c.set][0]};${o.css||''}"><header><i>${o.p??c.p}</i>${m?mark(k).replace(/--k:#\w+/,'--k:#fff'):`<b class="${n}">${c.n.replace(/^(コミックの|ゴムの|ティラノ|シェイプ|ティーン)/,'$1<wbr>')}</b>`}</header>${face(k)}${o.fx?`<p class="${c.fx?c.t.length>25?'lg':'':'no'}">${c.t}</p>`:''}<footer class="${c.set.length>5?'l':''}">${m?'':mark(k)}${c.set}</footer>${q}${o.back?'<s class="charenja-bk"></s>':''}</${t}>`};
const item=(k,cls='',at='')=>card(k,{tag:'button',cls:'charenja-it '+cls,at,fx:1});
/* いまのデッキ。押すと、上の行にそのカードの効果が出る */
const deckBar=()=>{const n={},f={};me.deck.forEach(k=>{const m=C[k].n;n[m]=(n[m]||0)+1;f[m]=k});const o=Object.keys(SETS),ks=Object.values(f).sort((a,b)=>o.indexOf(C[a].set)-o.indexOf(C[b].set)||C[a].p-C[b].p);
 return `<div class="charenja-dk"><small>いまのデッキ　${me.deck.length}枚・${ks.length}種類</small><div>${ks.map(k=>card(k,{tag:'button',mini:1,n:n[C[k].n]>1?'×'+n[C[k].n]:''})).join('')}</div></div>`};
/* 小さいカードを押すと、その場に吹き出しで説明が出る。もう一度押すか、ほかを押すと消える */
let tipK=null,tipU=null;const tipOff=()=>{const t=box.querySelector('.charenja-tip');if(t)t.remove();box.querySelectorAll('.see').forEach(x=>x.classList.remove('see'));tipK=tipU=null};
/* 吹き出し t を、カード b のそばへ置く。試合の札は動きの途中でも、止まった時の場所で測る */
function tipAt(t,b){const o=box.getBoundingClientRect();let x,y,bw=b.offsetWidth,bh=b.offsetHeight;if(b.dataset.u){x=y=0;for(let n=b;n&&n!==box;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}}else{const r=b.getBoundingClientRect();x=r.x-o.x;y=r.y-o.y}
 b.classList.add('see');const w=t.offsetWidth,h=t.offsetHeight,c=x+bw/2,l=Math.max(0,Math.min(o.width-w,c-w/2)),up=y>=h+10;
 t.style.left=l+'px';t.style.top=(up?y-h-11:y+bh+11)+'px';t.style.setProperty('--x',Math.max(18,Math.min(w-18,c-l))+'px');t.classList.toggle('dn',!up)}
function tip(b){const k=b.dataset.k,c=C[k],t=el(`<div class="charenja-tip" role="status" style="--c:${SETS[c.set][0]}"><b>${c.n}</b><span>${mark(k)}${c.set}　力${c.p}</span><p>${c.t}</p></div>`);box.append(t);tipK=k;tipU=(b.dataset.u||'').split(' ').pop()||null;tipAt(t,b)}
/* 試合の絵を描き直したあと：同じカードを探して付いていく。もう場にない（使い終わり・山へ戻った）なら消す */
const tipFollow=()=>{const t=box.querySelector('.charenja-tip');if(!t||!tipU)return;const b=[...box.querySelectorAll('[data-u]')].find(e=>e.dataset.u.split(' ').includes(tipU));b?tipAt(t,b):tipOff()};
box.addEventListener('click',e=>{const b=e.target.closest('.charenja-dk .charenja-k,.charenja-bench .charenja-k,.charenja-field .charenja-k'),k=tipK,u=tipU;tipOff();if(b&&!(b.dataset.k==k&&(!u||b.dataset.u.split(' ').includes(u)))){sfx('select');tip(b)}});
box.addEventListener('scroll',tipOff,true);
const head=(r,foe)=>`<div class="charenja-top"><span>${r<7?`第${r+1}回戦／全7回`:'決勝のまえに'}</span><span style="display:flex;align-items:center;gap:6px">つぎの相手 ${plHTML(foe)}</span></div>`;
const LVT={A:'弱め（力3まで）',B:'中くらい（力5まで）',C:'強い（力10まで）'};
/* 全員が自分の端末で同時に決める。決め終わった人には、まだの人の名前を見せる。view=自分の画面だけの前の用事（終わってから選ぶ） */
async function all(who,ui,cpu,view,ing='えらび中',end='決めた'){const left=new Set(who);let mine=!who.includes(me),over=false;
 const wait=()=>{if(over||quick()||!mine)return;const h=[...left].filter(p=>!ctx.isCpu(p.i));box.innerHTML=`<div class="charenja-wait"><div class="charenja-lead">${h.length?'ほかの人を待っています':'CPUが考えています'}<small>${h.length?'まだの人：'+h.map(p=>p.name).join('、'):''}</small></div><div class="charenja-chips">${who.map(p=>`<div class="${left.has(p)?'':'ok'}">${plHTML(p,false,left.has(p)?ing:end)}</div>`).join('')}</div></div>`};
 if(mine)Promise.resolve(view).then(wait);
 const vs=await Promise.all(who.map(async(p,k)=>{const v=await ctx.decide(p.i,async()=>{await view;if(over||!left.has(p))return null;const v=await ui(p);mine=true;left.delete(p);wait();return v},async()=>{await ctx.wait(20+k*30);return cpu(p)});left.delete(p);if(p==me)mine=true;if(left.size){await null;if(view)Promise.resolve(view).then(wait);else wait()}return v}));over=true;return vs}
/* どちらの山からもらうか */
const planUI=(r,foe)=>until(done=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead">どちらの山からもらう？<small>先に決めてから5枚めくります</small></div><div class="charenja-plan">${PLAN[r].map(([a,c],i)=>`<button data-p="${i}"><em class="charenja-bk"><span>${a}</span></em><b>${c}枚もらう</b><small>${LVT[a]}</small></button>`).join('')}</div>${deckBar()}`
  box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{sfx('select');done(+b.dataset.p)})});
/* カードを取る。返り値 {re,keep,pick,deck} */
async function draft(r,foe,l,cap,o,pre){let re=0,keep=-1,sel=[],got=[],xs=[];const canPay=ks=>{let d=me.deck.slice(),n=0;for(const k of ks){const q=need(k),w=d.filter(x=>q==1||C[x].set=='宇宙').slice(0,q);if(q&&w.length==q){d=less(d,w);n++}}return n},lim=()=>cap+canPay([...got,...sel.map(i=>o[i])])-got.length;
 await until(done=>{const draw=()=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead"></div><div class="charenja-hold"><div class="charenja-list">${got.map(k=>item(k,'on got')).join('')}${o.map((k,i)=>item(k,'dl',`data-i="${i}" style2`).replace(' style2','').replace('style="',`style="animation-delay:${i*70}ms;`)).join('')}</div></div>${deckBar()}
 <div class="charenja-foot row"><button class="btn sub" data-re></button><button class="btn" data-ok></button></div>`;
  const bs=[...box.querySelectorAll('[data-i]')],A=box.querySelector('[data-re]'),B=box.querySelector('[data-ok]');
  const upd=()=>{const t=got.length+sel.length;bs.forEach(x=>{x.classList.toggle('on',sel.includes(+x.dataset.i));x.setAttribute('aria-pressed',sel.includes(+x.dataset.i))});
   box.querySelector('.charenja-lead').innerHTML=`${lim()+got.length>cap?`さらに${lim()+got.length-cap}枚もらえます`:cap==1?'もらうカードを1枚えらぶ':got.length?'もう1枚えらべます':'もらうカードを2枚までえらぶ'}<small>${lim()+got.length>cap?'余分にもらう時は、デッキのカードと別れます':`強さ${l}の山から5枚。左上の数字が力`}</small>`;
   A.disabled=re||t>=cap||!pre.length;A.textContent=re?'引き直しずみ':!pre.length?'山にカードがありません':sel.length&&t<cap?'1枚残して引き直す':'引き直す';B.disabled=!t;B.textContent=t?t+'枚もらう':'もらう'};
  A.onclick=()=>{sfx('play');re=1;keep=sel.length?sel[0]:-1;({got,cur:o}=redraw(o,pre,keep));sel=[];draw()};
  B.onclick=async()=>{sfx('play');xs=[];const all=[...got,...sel.map(i=>o[i])];let d=me.deck.slice(),over=all.length-cap;
   for(const k of all){if(over<=0)break;const q=need(k),cut=[];if(!q)continue;for(let c=0;c<q;c++){const ch=[...new Set(d.filter(x=>q==1||C[x].set=='宇宙'))].sort((a,b)=>C[a].p-C[b].p);if(!ch.length)break;const v=await ctx.ask(`${C[k].n}の力で別れるカード${q>1?`（${c+1}/${q}）`:''}`,[...ch.map(x=>({t:`${C[x].n}　力${C[x].p}`,v:x})),{t:'えらび直す',v:'',sub:true}]);if(!v)return;cut.push(v);d=less(d,[v])}if(cut.length==q){xs.push({by:k,cut});over--}}
   if(over>0)return;done()};
  bs.forEach(b=>b.onclick=()=>{const i=+b.dataset.i;sfx('select');if(sel.includes(i))sel=sel.filter(x=>x!=i);else{sel.push(i);while(sel.length>lim()){const j=sel.findIndex((x,j)=>j<sel.length-1&&!need(o[x]));sel.splice(j<0?0:j,1)}}while(sel.length>lim())sel.pop();upd()});upd()};draw()});
 return{re,keep,pick:sel,xs,deck:await trim(r,foe,[...pay(me.deck,[...got,...sel.map(i=>o[i])],xs).d,...got,...sel.map(i=>o[i])])}}
/* いらないカードを外す。残したカードを返す */
async function trim(r,foe,deck){
 const cnt={},own={};deck.slice().sort((a,b)=>(C[b].lv=='0')-(C[a].lv=='0')).forEach(z=>{const k=Object.keys(cnt).find(q=>C[q].n==C[z].n)||z;cnt[k]=(cnt[k]||0)+1;(own[k]=own[k]||[]).push(z)});const keep={...cnt},ks=Object.keys(cnt).sort((a,b)=>C[a].p-C[b].p);
 await until(done=>{box.innerHTML=head(r,foe)+`<div class="charenja-lead">いらないカードを押して外す<small data-s></small></div><div class="charenja-hold"><div class="charenja-list two">${ks.map(k=>item(k)).join('')}</div></div><div class="charenja-foot row"><button class="btn" data-ok>このカードで戦う</button></div>`;
  const upd=()=>{const kinds=new Set(ks.filter(k=>keep[k]).map(k=>C[k].n)).size,t=ks.reduce((s,k)=>s+keep[k],0);box.querySelector('[data-s]').textContent=`${t}枚・${kinds}種類（控えに入るのは6種類まで）`;box.querySelector('[data-ok]').disabled=!t;
   box.querySelectorAll('.charenja-it').forEach(b=>{const k=b.dataset.k;b.classList.toggle('cut',!keep[k]);if(cnt[k]>1){let u=b.querySelector('u');if(!u)b.append(u=el('<u></u>'));u.textContent=keep[k]==cnt[k]?'×'+cnt[k]:`${keep[k]}/${cnt[k]}`}})};
  box.querySelectorAll('.charenja-it').forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx('select');keep[k]=keep[k]?keep[k]-1:cnt[k];upd()});
  box.querySelector('[data-ok]').onclick=()=>{sfx('play');done()};upd()});
 return ks.flatMap(k=>own[k].slice(cnt[k]-keep[k]))}
const begin=(x,y,m,M)=>Object.assign(arm(P,x,y,starter(x,y,ctx),ctx,m,M),{live:1});
/* 1試合を進める。全員の端末で同じ試合を同時に進め、人がえらぶ所は ctx.decide で待つ。V=自分が見る試合の画面（なければ画面なし） */
async function live(S,x,y,V){const who=[x,y];probe('begin',{S,x,y});while(S.win==null){if(V)V.before();const e=step(S);
  while(S.ask){const a=S.ask,p=who[a.s],nx=S.next;if(V)await V.asking(e,a);if(ctx.dead)return;const v=p.cpu?auto(S,a):await ctx.decide(p.i,()=>V?V.choose(a):auto(S,a),()=>auto(S,a));if(ctx.dead)return;S.ask=S.next=null;if(V)V.leave(a,v);apply(S,a,v,e.no);nx();if(V)V.back(a)}
  probe('step',{S,e});if(V)await V.after(e);if(ctx.dead)return}}
/* 試合の画面。追いつき中（quick）は何も出さず、見せる所に来たら出す。y が自分なら下、x が自分なら上下を入れ替えて自分を下に */
function viewer(S,x,y,title,tv){const same=ctx.net&&(tv?!ctx.isCpu(x.i)&&!ctx.isCpu(y.i):ctx.humans>1);
 const who=[x,y],at=x.me?[1,0]:[0,1];let fast=false,skip=false,wake=null,on=false,at0=null,had=null,asked=false,q,say,bn,ln,dk;
 const side=(i)=>`<div class="charenja-side">${i?'<div class="charenja-bench"></div>':''}<div class="charenja-who">${plHTML(who[at[i]])}<span data-d></span></div>${i?'':'<div class="charenja-bench"></div>'}</div>`;
 const mount=()=>{on=true;box.innerHTML=`<div class="charenja-top" style="justify-content:center;min-height:24px">${title}</div>${side(0)}<div class="charenja-field"><div class="charenja-lane"><div class="charenja-cards"></div><div class="charenja-num"></div></div><div class="charenja-say"></div><div class="charenja-lane charenja-me"><div class="charenja-cards"></div><div class="charenja-num"></div></div></div>${side(1)}<div class="charenja-foot row">${same?'<div class="charenja-same">ともだちと同じ速さで進みます</div>':'<button class="btn sub" data-f>はやく</button><button class="btn sub" data-k>結果まで（おまかせ）</button>'}</div>`;
  q=s=>[...box.querySelectorAll(s)];say=q('.charenja-say')[0];bn=q('.charenja-bench');ln=q('.charenja-lane');dk=q('[data-d]');
  if(!same)q('[data-f]')[0].onclick=e=>{sfx('select');fast=!fast;e.target.textContent=fast?'ふつうの速さ':'はやく'};
  if(!same)q('.charenja-foot [data-k]')[0].onclick=()=>{sfx('select');skip=true;if(wake)wake()};due=performance.now()};
 const tell=(a,b='')=>say.innerHTML=`<div>${a}${b?`<br><small>${b}</small>`:''}</div>`;
 // カード1枚ずつの番号（吹き出しが追いかけるため）
 const ids=new WeakMap;let idn=0;const uid=a=>`data-u="${a.map(c=>ids.get(c)||(ids.set(c,++idn),idn)).join(' ')}"`;
 // 奪われたカードは、旗の場所から控えへ飛ばす
 const rects=()=>ln.map(l=>{const c=l.querySelector('.charenja-c:last-child');return c&&c.getBoundingClientRect()});
 const fly=(from,i,had)=>{if(!from)return;[...bn[i].querySelectorAll('.charenja-slot.f')].forEach((e,j)=>{const b=S.s[at[i]].bench[j];if(had[b.k]===b.c.length)return;const r=e.getBoundingClientRect();e.style.zIndex=4;e.animate([{transform:`translate(${from.x+from.width/2-r.x-r.width/2}px,${from.y+from.height/2-r.y-r.height/2}px) scale(${from.width/r.width})`},{transform:'none'}],{duration:fast?180:430,easing:'cubic-bezier(.4,0,.2,1)'})})};
 const paint=(neu)=>{for(const i of [0,1]){const s=S.s[at[i]],d=S.hold==at[i],cs=d?S.stack.slice(-1):S.atk;dk[i].textContent=`山${s.deck.length}・控え${s.bench.length}/6・使い終わり${s.ex.length}`;
  bn[i].innerHTML=Array.from({length:6},(_,j)=>{const b=s.bench[j];return b?card(b.k,{tag:'button',mini:1,at:uid(b.c),cls:'charenja-slot f',n:b.c.length>1?'×'+b.c.length:''}):'<span class="charenja-slot"></span>'}).join('');
  ln[i].classList.toggle('def',d&&S.stack.length>0);const h=Math.min(ln[i].clientHeight-14,174),mini=h<112,cw=h/1.5,w=ln[i].clientWidth-104,ov=cs.length>1?Math.min(5,(w-cw)/(cs.length-1)-cw):0;
  ln[i].children[0].innerHTML=cs.map(c=>card(c.k,{mini,at:uid(d?S.stack:[c]),p:d?defPow(S):c.v,cls:'charenja-c'+(c==neu?' in':'')+(d&&S.stack.length>1?' pile':''),back:c==neu,css:`width:${cw}px;height:${h}px;font-size:${cw/10}px;--ov:${ov}px;--dy:${i?40:-40}px`})).join('');
  ln[i].children[1].innerHTML=S.stack.length?(d?`${FLAG}守り<b>${defPow(S)}</b>`:`攻め<b>${S.sum}</b>`):''}tipFollow()};
 // 決めた時刻どおりに進める（遅れた端末は追いつく）ので、友達と同じ場面がそろう
 let due=performance.now();const note=(no,s)=>no.map(x=>x.m?who[s].me?x.m:x.p:x).join('・'),pause=ms=>{if(skip)return null;due+=fast?ms/3:ms;return new Promise(r=>{wake=r;ctx.later(r,Math.max(0,due-performance.now()))})};
 const ready=async()=>{if(quick()||skip)return false;if(!on){mount();paint();tell('試合開始',`先に旗を持つのは ${who[S.hold].name}`);await pause(900)}return!ctx.dead};
 const show=e=>{const p=who[e.s].name,c=e.c;paint(e.t=='take'||asked?null:c);if(e.t=='take'&&at0){const i=at.indexOf(1-e.s);fly(at0[i],i,had[i])}
  if(e.t=='open'){if(!asked)sfx('play');tell(`${p}が旗を持った：${nm(c.k)}`,note(e.no,e.s)||C[c.k].t)}
  else if(e.t=='flip'){if(!asked)sfx('select');tell(`${p}の攻め：${nm(c.k)} 力${c.v}`,note(e.no,e.s)||C[c.k].t)}
  else if(e.t=='take'){if(!asked)sfx('turn');tell(`${p}が旗を奪った！`,note(e.no,1-e.s)||'相手のカードは控えへ')}};
 /* カードの見た目 els を、山・使い終わりの枚数の所 t へ吸いこませる */
 const sink=(els,t)=>{const o=box.getBoundingClientRect(),g=t.getBoundingClientRect();els.forEach((e,i)=>{const r=e.getBoundingClientRect();if(!r.width)return;const c=e.cloneNode(true);c.classList.remove('on','ord','dl','see');c.querySelectorAll('u,.charenja-bd').forEach(x=>x.remove());Object.assign(c.style,{position:'absolute',left:r.x-o.x+'px',top:r.y-o.y+'px',width:r.width+'px',height:r.height+'px',margin:0,zIndex:40,pointerEvents:'none',fontSize:getComputedStyle(e).fontSize,animation:'none',transition:'none'});box.append(c);
   c.animate([{transform:'none'},{transform:'translateY(-14px) scale(1.06)',offset:.25},{transform:`translate(${g.x+g.width/2-r.x-r.width/2}px,${g.y+g.height/2-r.y-r.height/2}px) scale(.12)`,opacity:.5}],{duration:fast?260:560,delay:i*90,easing:'ease-in-out',fill:'both'}).onfinish=()=>c.remove()})};
 /* えらぶ札の板。返り値は候補の番号の並び */
 const choose=async a=>{if(skip)return auto(S,a);if(!on)await ready();if(skip||ctx.dead)return auto(S,a);const q=ASK[a.k],ord=a.k=='sort3',bench=a.k=='out'||a.k=='star'||a.k=='siren'||a.k=='back';
  // 控えの同じカードは1枚にまとめ、押すたびに枚数が増える
  const gr=[];a.xs.forEach((c,i)=>{const g=bench&&gr.find(g=>a.xs[g[0]].k==c.k);g?g.push(i):gr.push([i])});const cnt=gr.map(()=>0);let sel=[];
  const v=await until(ok=>{const pn=el(`<div class="charenja-ask"><div class="charenja-lead">${a.hi>1&&!ord?q.t.replace('1枚','')+`（${a.hi}枚まで）`:a.k=='out'?q.t+'（1枚まで）':q.t}<small>${nm(S.askBy)}の効果。${q.b}</small></div><div class="charenja-hold"><div class="charenja-list two">${gr.map((g,i)=>item(a.xs[g[0]].k,'dl',`data-i="${i}"`).replace('style="',`style="animation-delay:${Math.min(i,8)*50}ms;`)).join('')}</div></div><div class="charenja-foot row"><button class="btn sub" data-no></button><button class="btn" data-ok></button></div></div>`);
   pn.style.setProperty('--n',Math.min(3,gr.length));pn.classList.toggle('many',gr.length>3);box.append(pn);const bs=[...pn.querySelectorAll('[data-i]')],N=pn.querySelector('[data-no]'),Y=pn.querySelector('[data-ok]');
   const upd=()=>{const t=ord?sel.length:cnt.reduce((x,y)=>x+y,0);bs.forEach((b,i)=>{const o=sel.indexOf(i);b.classList.toggle('on',!ord&&cnt[i]>0);b.classList.toggle('ord',ord&&o>=0);b.classList.toggle('low',a.k=='look2'&&t>0&&!cnt[i]);b.setAttribute('aria-pressed',ord?o>=0:cnt[i]>0);b.querySelectorAll('.charenja-bd,u').forEach(x=>x.remove());if(ord&&o>=0)b.append(el(`<em class="charenja-bd">${o+1}</em>`));if(gr[i].length>1)b.append(el(`<u>${cnt[i]?`${cnt[i]}/${gr[i].length}`:'×'+gr[i].length}</u>`))});
    N.textContent=ord?sel.length?'押し直す':'今の順のまま':a.k=='siren'?'外さない':a.k=='star'?'戻さない':'送らない';N.style.display=ord||!a.lo?'':'none';Y.disabled=ord?sel.length<a.xs.length:!t;Y.textContent=ord?'この順にする':!t?'えらんでください':a.k=='look2'?'これを上に残す':a.k=='sink'?'底へ送る':a.k=='seer'||a.k=='back'||a.k=='star'?(t>1?t+'枚':'')+'山の上へ置く':a.k=='siren'?'外す':`${t}枚送る`};
   const end=(v,els)=>{sfx('play');const i=at.indexOf(a.s);if(!bench&&els.length)sink(els,dk[i]);pn.classList.add('bye');pn.style.pointerEvents='none';ctx.later(()=>pn.remove(),220);ok(v)};
   bs.forEach((b,i)=>b.onclick=()=>{sfx('select');if(ord){if(sel.includes(i))sel=sel.slice(0,sel.indexOf(i));else sel.push(i);if(sel.length==a.xs.length-1)sel.push(a.xs.findIndex((_,j)=>!sel.includes(j)))}
    else if(a.hi==1){const w=cnt[i];cnt.fill(0);cnt[i]=w&&!a.lo?0:1}else{const t=cnt.reduce((x,y)=>x+y,0);cnt[i]=cnt[i]<gr[i].length&&t<a.hi?cnt[i]+1:0}upd()});
   N.onclick=()=>{if(ord&&sel.length){sfx('select');sel=[];upd();return}end(ord?a.xs.map((_,i)=>i):[],[])};
   Y.onclick=()=>{if(!Y.disabled)end(ord?sel:gr.flatMap((g,i)=>g.slice(0,cnt[i])),ord?sel.map(i=>bs[i]):bs.filter((_,i)=>cnt[i]))};upd()});return v};
 return{choose,
  before(){asked=false;if(!on||quick()||skip)return;at0=rects();had=[0,1].map(i=>Object.fromEntries(S.s[at[i]].bench.map(b=>[b.k,b.c.length])))},
  // めくったカードを見せてから、えらぶ人を待つ
  async asking(e,a){if(!await ready())return;if(!asked){show(e);asked=true}const p=who[a.s];tell(`${p.name}が${e.t=='take'?'旗を奪われた':'めくった'}：${nm(S.askBy)}`,p.me?ASK[a.k].t:`${p.name}が考えています…`);await pause(p.me?650:p.cpu?900:500)},
  leave(a,v){if(!on||quick()||skip)return;due=Math.max(due,performance.now());if(!['out','star','siren','back'].includes(a.k)||!Array.isArray(v))return;const i=at.indexOf(a.k=='siren'?1-a.s:a.s),els=v.map(j=>a.xs[j]&&box.querySelector(`.charenja-bench [data-u~="${ids.get(a.xs[j])}"]`)).filter(Boolean);sink([...new Set(els)],dk[i])},
  back(){if(on&&!quick()&&!skip)paint()},
  async after(e){if(e.t=='end'&&!asked&&!on&&!await ready())return;if(!await ready())return;if(e.t=='end')return;show(e);await pause((e.t=='open'?1000:e.t=='flip'?800:850)+(asked?500:0))},
  async finish(){if(quick()||ctx.dead)return;if(!on)mount();paint();
 const w=who[S.win],l=who[1-S.win],mine=x.me||y.me;sfx(w.me?'win':mine?'bad':'good');
 tell(`${w.name}の勝ち！${tv?`　${w.me||open?`勝ち星 +${tv}点`:'勝ち星 +1'}`:''}`,S.over?`${l.name}の控えが6枠をこえた`:`${l.name}の山が尽きた`);
 if(w.me||!mine)for(let i=0;i<14;i++){const z=10+R(26),b=el(`<i class="charenja-bub" style="left:${R(92)}%;width:${z}px;height:${z}px;animation-delay:${R(500)}ms"></i>`);box.append(b);ctx.later(()=>b.remove(),2000)}
 const f=q('.charenja-foot')[0];f.innerHTML='<button class="btn">つぎへ</button>';await until(r=>f.firstChild.onclick=()=>{sfx('select');r()})}}}
/* 途中の成績。4人以上では相手の点を見せない（勝ち星の回と、おまけの点だけ） */
const board=(title,btns,res,note='')=>until(done=>{const show=p=>open||p.me,rk=open?rankOf(ps):ps.slice().sort((a,b)=>b.tro.length-a.tro.length||lastT(b)-lastT(a)||a.i-b.i);
 box.innerHTML=`<div class="charenja-lead" style="font-size:20px">${title}<small>${note||(open?'11点差がつくと終わり':'丸は勝った回。相手の点は最後まで見えません')}</small></div><div class="charenja-list">${rk.map(p=>`<div class="charenja-rk ${p.me?'me':''}">${plHTML(p)}<span class="charenja-tr">${p.tro.map(t=>`<i>${t.r+1}</i>`).join('')}</span><small>${p.fan?`おまけ${p.fan}`:''}</small><u>${show(p)?pts(p)+'点':'？点'}</u></div>`).join('')}</div><div class="charenja-foot row">${btns.map((b,i)=>`<button class="btn ${i?'sub':''}">${b}</button>`).join('')}</div>`;
 box.querySelectorAll('.btn').forEach((b,i)=>b.onclick=()=>{sfx('select');done(i)})});
for(let r=0;r<7;r++){const pr=pairs(n,r),mp=pr.find(p=>p.includes(ctx.me)),foe=ps[mp[0]==ctx.me?mp[1]:mp[0]];probe('round',{r,pr});
 const plan=(PLAN[r].length>1?await all(ps,()=>planUI(r,foe),p=>cpuPlan(P,p.deck,r,ctx.lvOf(p.i),p.tro.length)):ps.map(()=>0)).map(v=>PLAN[r][v===1&&PLAN[r][1]?1:0]);if(ctx.dead)return;
 const {o,pre}=dealAll(P,plan.map(x=>x[0]),ctx);
 const vs=await all(ps,p=>draft(r,foe,...plan[p.i],o[p.i],pre[p.i]),p=>cpuPick(P,p.deck,r,plan[p.i][1],o[p.i],pre[p.i],ctx.lvOf(p.i),p.tro.length));if(ctx.dead)return;
 const back={A:[],B:[],C:[]};ps.forEach(p=>back[plan[p.i][0]].push(...take(P,p,plan[p.i][1],o[p.i],pre[p.i],vs[p.i])));for(const l in back)P.pile[l].unshift(...back[l]);
 ps.forEach(p=>probe('deck',{p,r}));
 // 全部の試合を同時に進め、自分の試合を画面に出す
 const lo=TRO[r][0],hi=TRO[r][3],gs=pr.map(([a,b],m)=>({x:ps[a],y:ps[b],v:TR[r].pop(),S:begin(ps[a],ps[b],m,pr.length)})),my=gs.find(q=>q.x.me||q.y.me),V=viewer(my.S,my.x,my.y,`第${r+1}回戦　勝ち星は${lo}〜${hi}点`,my.v);let fin=false;
 const go=gs.map(q=>live(q.S,q.x,q.y,q==my?V:null)),view=go[gs.indexOf(my)].then(()=>V.finish()).then(()=>{if(!fin&&!quick()&&!ctx.dead)box.innerHTML='<div class="charenja-wait"><div class="charenja-lead">ほかの試合が終わるのを待っています</div></div>'});
 await Promise.all(go);if(ctx.dead)return;fin=true;done(P,gs.map(q=>q.S),gs.map(q=>[q.x,q.y]));
 for(const {x,y,v,S} of gs){const w=S.win?y:x;w.tro.push({r,v});probe('won',{S,x,y,w,r,v})}
 const gap=open&&Math.abs(pts(ps[0])-pts(ps[1]))>=LEAD;
 if(ctx.net){await all(ps,()=>1,()=>1,view,'試合中','終わった')}else await view;if(ctx.dead)return;
 if(!quick()){if(r<6)await board(`第${r+1}回戦を終えて`,[gap?'結果へ':`第${r+2}回戦へ`],null,gap?'11点差がつきました':'')}
 if(gap)break}
const rk=rankOf(ps);let out=rk;probe('rank',{rk});
/* 決勝（2人のときはなし）。新しいカードはもらわず、外すことだけできる。友達がいる時は、全員がそろってから同時に見始める */
if(!open){const [x,y]=rk,inF=x.me||y.me,foe=x.me?y:x;
 const view=quick()?null:board('7回戦が終わりました',inF?['決勝へ進む']:ctx.net&&ctx.humans>1?['決勝を見る']:['決勝を見る','結果だけ見る'],null,`決勝は ${x.name} と ${y.name}`);
 const ds=await all([x,y],()=>trim(7,foe,me.deck),p=>cpuCut(P,p.deck,ctx.lvOf(p.i),p.tro.length),view);if(ctx.dead)return;
 [x,y].forEach((p,i)=>cutTo(P,p,p.deck,ds[i]));
 probe('final',{x,y});const S=begin(x,y);
 if(ctx.net){await all(ps,()=>1,()=>1,view,'準備中','準備OK');if(ctx.dead)return}
 const no=await view;if(ctx.dead)return;const V=no?null:viewer(S,x,y,'決勝　上位2人の対決',0);await live(S,x,y,V);if(ctx.dead)return;if(V)await V.finish();
 if(ctx.dead)return;const w=S.win?y:x;out=[w,w==x?y:x,...rk.slice(2)]}
const key=p=>[pts(p),p.tro.length,lastT(p)].join(),rank=(p,i)=>!open&&i<2?i+1:1+out.findIndex((q,j)=>(open||j>1)&&key(q)==key(p));
ctx.result({title:out[0].me?'優勝おめでとう！':`優勝は${out[0].name}`,rows:out.map((p,i)=>({seat:p.i,rank:rank(p,i),name:p.name,score:pts(p)+'点',me:p.me})),note:open?'勝ち星の点とおまけの合計です。':'1位と2位は決勝の結果。点は勝ち星とおまけの合計です。'})
}})})();
