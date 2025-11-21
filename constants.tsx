
import React from 'react';
import { GameStage, AnyStageContent } from './types';
import { DetectiveQuestionIcon } from './components/icons/DetectiveQuestionIcon';
import { DetectiveSmileIcon } from './components/icons/DetectiveSmileIcon';
import { LockIcon } from './components/icons/LockIcon';
import { KeyIcon } from './components/icons/KeyIcon';
import { PaperIcon } from './components/icons/PaperIcon';
import { HeartIcon } from './components/icons/HeartIcon';
import { PuzzleIcon } from './components/icons/PuzzleIcon';
import { TreasureChestIllustration } from './components/icons/SafeIllustration';
import { OpenedTreasureChestIllustration } from './components/icons/OpenedTreasureChestIllustration';

const Riddle = () => (
  <div className="text-center text-2xl md:text-3xl space-y-4 text-cyan-300 tracking-widest font-serif">
    <p className="text-4xl md:text-5xl drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">☆O□♤♢△</p>
    <p>🏇＝♤□△</p>
    <p>🦌🛐🧘‍♂️＝☆△♢△</p>
    <p>さとこ　⇦❤⇒ ♧△♢♤</p>
  </div>
);

export const STAGE_CONTENT: { [key in GameStage]?: AnyStageContent } = {
  [GameStage.WELCOME]: {
    type: 'welcome',
    title: '愛の探偵AI～『キズナの宝石』を手に入れよう～',
    icon: <DetectiveQuestionIcon />,
    text: (
      <>
        私は探偵AI、愛の探偵です。
        <br />
        ふたりとも付き合って一年、おめでとう。
        <br />
        記念に私からあなた達へ愛の謎解きをプレゼントします。
        <br />
        もし、この謎解きを完全にクリアできた時には、あなたたちは、未来の愛を確約する<strong className="text-indigo-300">『キズナの宝石』</strong>を手に入れているでしょう。
      </>
    ),
  },
  [GameStage.INTRO_QUIZ]: {
    type: 'dialogue',
    icon: <DetectiveQuestionIcon />,
    text: (
        <>
            <span className="block text-center text-indigo-300 font-bold mb-4 tracking-widest">【ステージ１：謎解きの腕試し】</span>
            まずは、君たちの推理力を試そう。
            <br />
            次の３つの謎が解けるだろうか。
            <br />
            準備はいいかね？
        </>
    ),
  },
  [GameStage.STAGE_1_Q1]: {
    type: 'quiz',
    icon: <PuzzleIcon />,
    title: '謎解き力試し No.1',
    question: '付き合って初めて泊まったホテルの名前は？',
    quizType: 'mcq',
    options: ['グランドニッコー東京ベイ', 'シェラトングランデ東京ベイ', '東京ベイ舞洲ホテル', 'ここにはない。'],
    answer: 'ここにはない。',
  },
  [GameStage.STAGE_1_Q2]: {
    type: 'quiz',
    icon: <PuzzleIcon />,
    title: '謎解き力試し No.2',
    question: 'ボクの好きな外食チェーンは？',
    quizType: 'text',
    placeholder: '正式名称を記入せよ',
    answer: 'びっくりドンキー',
  },
  [GameStage.STAGE_1_Q3]: {
    type: 'quiz',
    icon: <PuzzleIcon />,
    title: '謎解き力試し No.3',
    question: '一緒に泊まったホテルは今回で何箇所目？',
    quizType: 'number',
    placeholder: '半角数字で入力せよ',
    answer: '6',
  },
  [GameStage.STAGE_1_COMPLETE]: {
    type: 'dialogue',
    icon: <DetectiveSmileIcon />,
    illustration: <TreasureChestIllustration />,
    text: (
      <>
        いいだろう、君たちの力は十分だよ。
        <br />
        これで、謎を解く能力は証明された。
        <br />
        <br />
        それじゃあこの宝箱を君たちにあげるよ。
        <br />
        この宝箱の中に<strong className="text-indigo-300">『キズナの宝石』</strong>が入っている、、らしい。
        <br />
        <span className="text-sm opacity-80">・・・まあ私自身、この宝箱の中に本当は何が入っているかは知らないんだけどね。</span>
      </>
    ),
  },
  [GameStage.STAGE_2_INTRO]: {
    type: 'dialogue',
    icon: <LockIcon />,
    text: (
        <>
            <span className="block text-center text-indigo-300 font-bold mb-4 tracking-widest">【ステージ２：宝箱のカギを開け。中には<strong className="text-indigo-300">『キズナの宝石』</strong>!?】</span>
            というのも、この宝箱を開けるには、三つの鍵が必要だ。
            <br />
            鍵は謎を解くことで開く。
            <br />
            <br />
            君たちがもし３つの鍵の謎を解ければ、宝箱が開き<strong className="text-indigo-300">『キズナの宝石』</strong>が手に入るだろう。
            <br />
            <br />
            では、さっそくひとつめの鍵の謎を解いてみよう。
        </>
    ),
  },
  [GameStage.STAGE_2_Q1]: {
    type: 'quiz',
    icon: <KeyIcon />,
    title: '第一の鍵',
    question: '最初の鍵の謎だ。さて気張っていこう。\n象徴的なカタチ、その名前は何か。',
    quizType: 'text',
    placeholder: 'カタカナで入力せよ',
    answer: 'ソライロ',
  },
  [GameStage.STAGE_2_Q1_SUCCESS]: {
    type: 'dialogue',
    icon: <DetectiveSmileIcon />,
    text: (
      <>
        <span className="block text-center text-indigo-300 font-bold mb-4">
          （ひとつめの鍵が開いた）
        </span>
        さすがだね、名探偵！
        <br />
        どうやら正解のようだ。
        <br />
        <br />
        謎解きにはリラックスも必要だ。
        <br />
        カクテルでも飲みながら、次の謎を解きましょうか。
      </>
    ),
  },
  [GameStage.STAGE_2_Q2]: {
    type: 'quiz',
    icon: <KeyIcon />,
    title: '第二の鍵',
    question: 'カクテル片手にいいね。\nなかなか様になっているよ。\nさて、次の鍵の謎だよ。\n\n大理石の上に浮かぶ、光る白い箱がいくつかあるはずだ。',
    quizType: 'text',
    placeholder: '例: 5個',
    answer: '14個',
  },
  [GameStage.STAGE_2_Q2_SUCCESS]: {
    type: 'dialogue',
    icon: <DetectiveSmileIcon />,
    text: (
       <>
        <span className="block text-center text-indigo-300 font-bold mb-4">
          （ふたつめの鍵が開いた）
        </span>
        <strong>やるね、どうやら正解のようだ！</strong>
        <br />
        愛の目撃者たる探偵AIも、君たちの洞察力に感服だよ。
        <br />
        <br />
        さて、最後の鍵も開けちゃおう。
      </>
    ),
  },
  [GameStage.STAGE_2_Q3]: {
    type: 'quiz',
    icon: <KeyIcon />,
    title: '第三の鍵',
    question: '外に光るあの会社の名前をカタカナで入力せよ。',
    quizType: 'text',
    placeholder: 'カタカナで入力せよ',
    answer: 'ノムラショウケン',
    riddle: <Riddle />,
  },
  [GameStage.STAGE_2_Q3_SUCCESS]: {
    type: 'dialogue',
    icon: <DetectiveSmileIcon />,
    illustration: <OpenedTreasureChestIllustration />,
    text: (
       <>
        <span className="block text-center text-indigo-300 font-bold mb-4">
          （さいごの鍵が開いた）
        </span>
        完璧だ！ 君たちの知力と愛の力に乾杯！
        <br />
        <br />
        宝箱の鍵がすべて開いたようだ。
        <br />
        さて、宝箱を開くよ。
      </>
    ),
  },
  [GameStage.SAFE_OPENED]: {
    type: 'dialogue',
    icon: <PaperIcon />,
    text: (
      <>
        あれ！？
        <br />
        中には<strong className="text-indigo-300">『キズナの宝石』</strong>があるはずなのに！？
        <br />
        <strong className="text-red-400">”紙切れ”</strong>１枚だけ・・・？
        <br />
        <br />
        あれ、何か書いてある。
        <br />
        一度部屋に戻って確認しよう。
      </>
    ),
  },
  [GameStage.STAGE_3_INTRO]: {
    type: 'dialogue',
    icon: <DetectiveQuestionIcon />,
    text: (
        <>
            <span className="block text-center text-indigo-300 font-bold mb-4 tracking-widest">【ステージ３：<strong className="text-red-400">”紙切れ”</strong>の謎。<strong className="text-indigo-300">『キズナの宝石』</strong>はどこ？】</span>
            部屋に戻って来たね。
            <br />
            さて、<strong className="text-indigo-300">『キズナの宝石』</strong>が入っていると思った宝箱には
            <br />
            何かが書かれた<strong className="text-red-400">”紙切れ”</strong>１枚。
            <br />
            <br />
            じゃあ、書いてある文を読むね
        </>
    ),
  },
  [GameStage.STAGE_3_QUIZ]: {
    type: 'final_choice',
    icon: <HeartIcon />,
    title: '未来への選択',
    text: '『キズナの宝石の在処はどこか。』',
    question: '『デートに最適な秋とは？』',
    choices: [
      { text: '芸術の秋', location: '部屋のテーブルの引き出し' },
      { text: '食欲の秋', location: 'ベッドの下' },
      { text: 'お魚の秋', location: 'テレビの裏' },
    ],
  },
  [GameStage.STAGE_3_RESULT]: {
    type: 'final_dialogue',
    icon: <PaperIcon />,
    text: 'ん？紙に文章が浮かび上がって来たぞ！\n\n『{location}』\n\n・・・どういうことだ？',
  },
  [GameStage.EPILOGUE]: {
    type: 'dialogue',
    layoutStyle: 'speech',
    icon: <DetectiveQuestionIcon />,
    text: (
      <>
        なるほどね、紙に浮かび上がったのは地図の場所。
        <br />
        君たちが今持っているのは、まさしく地図。
        <br />
        <br />
        つまり、<strong className="text-indigo-300">『キズナの宝石』</strong>の在処が示されたモノなんだよ。
      </>
    ),
  },
  [GameStage.FINAL_INSTRUCTIONS]: {
      type: 'epilogue',
      layoutStyle: 'bright',
      icon: <DetectiveSmileIcon />,
      text: [
          <span className="block text-center text-indigo-500 font-bold mb-4 tracking-widest">【ステージ４：<strong className="text-indigo-500">『キズナの宝石』</strong>を探しに行こう。】</span>,
          <>さあ、<strong className="text-xl text-indigo-600">明日</strong>、示された場所に<strong className="text-indigo-500">『キズナの宝石』</strong>を探しに行くんだ。</>,
          'グッドラック。いってらっしゃい。'
      ]
  }
};
