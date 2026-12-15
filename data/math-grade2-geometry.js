/* 二年级数学原创图形与空间思维题 v0.1
 * 使用文本符号呈现图形，兼容当前网页答题组件；后续可升级为可交互图形题。
 * 题目原创，仍需按学校实际教材与教师意见复核。
 */
(function(){
  const questions = [
    {id:"G2-MATH-U-L3-G001",term:"上册",level:3,knowledgePoint:"方格中的图形计数",type:"图形观察",q:"用4个一样大的小正方形拼成一个2行2列的方格：□ □ / □ □。一共能数出几个大小不同的正方形？",a:["4个","5个","6个","8个"],c:1,h:"先数4个最小的，再看看能不能把四个小格合成一个大正方形。",e:"有4个小正方形；四个小格合起来还能组成1个大正方形，共4+1=5个。",variantDirection:"改变方格行列数，区分正方形与长方形并练习有序计数。"},
    {id:"G2-MATH-U-L3-G002",term:"上册",level:3,knowledgePoint:"图形周期规律",type:"图形规律",q:"图形按下面的顺序重复排列：▲ ● ■ ▲ ● ■ ▲ ● （ ）。括号里应该是什么图形？",a:["▲","●","■","◆"],c:2,h:"每3个图形为一组，看看前面出现过的顺序。",e:"排列规律是▲、●、■三个图形循环出现。▲、●之后应是■。",variantDirection:"更换图形组合和循环长度，训练识别重复单元。"},
    {id:"G2-MATH-U-L4-G001",term:"上册",level:4,knowledgePoint:"组合图形周长观察",type:"空间与图形",q:"用3个边长都是1厘米的小正方形，沿边拼成一个L形（上面横着2个，左下再接1个）。拼成图形的外边线一共长多少厘米？",a:["6厘米","8厘米","9厘米","10厘米"],c:1,h:"先把3个小正方形的周长相加，再减去拼接处被挡住的边。",e:"3个小正方形周长共12厘米。L形有2条拼接边，每条拼接边在相加时被算了两次，要减去2×2=4厘米，所以外边线长12-4=8厘米。",variantDirection:"改变小正方形数量和拼接方式，数清内部重合边。"},
    {id:"G2-MATH-U-L4-G002",term:"上册",level:4,knowledgePoint:"图形分割与面积直观",type:"图形推理",q:"一个长方形纸片，从上边中点向下边中点画一条直线，把它分成左右两部分。剪开后会得到几个小长方形？",a:["1个","2个","3个","4个"],c:1,h:"想象这条线从长方形的一条边一直连到对边。",e:"这条直线把原长方形分成左、右两块，每一块都是一个长方形，所以得到2个。",variantDirection:"改变切割线的位置或方向，辨认分割后图形的形状。"},
    {id:"G2-MATH-L-L3-G001",term:"下册",level:3,knowledgePoint:"图形旋转与方向",type:"空间想象",q:"箭头原来朝上：↑。把它顺时针旋转四分之一圈后，箭头朝向哪里？",a:["↑","↓","←","→"],c:3,h:"顺时针转四分之一圈，就是像钟表指针一样向右转90度。",e:"箭头从朝上向右转四分之一圈后，指向右边：→。",variantDirection:"改变起始方向和旋转方向，训练方向变化判断。"},
    {id:"G2-MATH-L-L3-G002",term:"下册",level:3,knowledgePoint:"图形轴对称直观辨认",type:"对称观察",q:"下面哪一个图形沿着竖直中线对折后，两边能够完全重合？",a:["字母L形","等腰三角形","字母F形","不规则闪电形"],c:1,h:"想象从图形正中间竖着剪开，再把一边翻过去。",e:"等腰三角形沿顶角到底边中点的竖直线对折，两边可以重合；其他三个图形不能。",variantDirection:"使用不同方向的对称轴和常见图形，练习折叠判断。"},
    {id:"G2-MATH-L-L4-G001",term:"下册",level:4,knowledgePoint:"方格中长方形分类计数",type:"图形枚举",q:"一个2行2列的方格由4个相同小正方形组成。沿格线能数出多少个长方形（正方形也算长方形）？",a:["4个","5个","8个","9个"],c:3,h:"先数4个小格，再数横着或竖着由两个小格组成的长方形，最后数整个大图形。",e:"4个小正方形；横向相邻两个组成2个长方形，纵向相邻两个组成2个长方形；整个2×2大图形1个。共4+2+2+1=9个。",variantDirection:"改变方格行列数，按宽和高分类，避免重复或遗漏。"},
    {id:"G2-MATH-L-L4-G002",term:"下册",level:4,knowledgePoint:"方格图形有序计数",type:"图形枚举",q:"一个2行3列的方格由6个相同小正方形组成。沿格线一共能数出多少个正方形？",a:["6个","7个","8个","9个"],c:2,h:"先数6个边长为1格的小正方形，再找找有没有边长为2格的大正方形。",e:"有6个1×1小正方形；在2行3列方格中，可以组成2个2×2大正方形，共6+2=8个。",variantDirection:"改变方格行列数，分尺寸统计正方形数量。"}
  ];
  const interactionById = {
    "G2-MATH-U-L3-G001": "grid-count",
    "G2-MATH-L-L3-G001": "rotate-arrow",
    "G2-MATH-U-L4-G001": "shape-arrange"
  };
  const share={1:10,2:15,3:25,4:40};
  for(const q of questions){
    q.interactionType=interactionById[q.id]||"visual-only";
    q.questionStyle=q.type;q.type="选择题";q.grade=2;q.subject="数学";q.unit="待按学校实际教材核验";q.p=share[q.level];
    q.variantDirection=q.variantDirection+"；后续需教师复核。";
    q.reviewStatus="演示题-待教材与教师复核";
    q.knowledgePointStatus="暂拟标签-待教材核验";
    q.originality="原创题目；参考国际竞赛图形观察与空间思维能力维度，不复制原题";
    window.KK_MATH_BANK[q.term][String(q.level)].push(q);
  }
  window.KK_MATH_QUESTIONS.push(...questions);
  window.KK_MATH_GEOMETRY_QUESTIONS=questions;
})();