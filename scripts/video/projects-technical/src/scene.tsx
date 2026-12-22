import { makeScene2D, Rect, Txt, Line } from '@motion-canvas/2d';
import { all, createRef, waitFor } from '@motion-canvas/core';
import data from './timed.json';

const palette = ['#2354d7', '#148044', '#bc570d'];
const groups = ['01. MY EXPERIENCE', '02. MY PROJECT', '03. MY LEARNING'];
const cards = [
  ['My background', 'Frontend · Backend'],
  ['Daily work', 'Requirements · Code · Bugs'],
  ['Personal projects', 'Build useful things'],
  ['For my family', 'A learning application'],
  ['What it offers', 'Vocabulary · Grammar · Review'],
  ['Technologies', 'React · Next.js'],
  ['The challenge', 'Simple and easy to use'],
  ['My approach', 'Build and test step by step'],
  ['What I learned', 'Design · User experience'],
  ['My skills', 'Problem-solving · Technical skills'],
  ['Looking ahead', 'Useful real-world products'],
];
export default makeScene2D(function* (view) {
  view.fill('#05070b');
  const caption = createRef<Txt>();
  const counter = createRef<Txt>();
  view.add(
    <>
      <Rect
        width={1800}
        height={1000}
        radius={35}
        fill={'#ffffff'}
        stroke={'#dce3ef'}
        lineWidth={2}
      />
      <Txt
        y={-443}
        text={'ENGLISH SPEAKING · PRESENTATION'}
        fontFamily={'Arial'}
        fontSize={22}
        fontWeight={700}
        letterSpacing={3}
        fill={'#69758b'}
      />
      {groups.map((g, i) => (
        <Rect x={(i - 1) * 550} y={-365} width={510} height={72} radius={17} fill={palette[i]}>
          <Txt text={g} fontFamily={'Arial'} fontSize={25} fontWeight={700} fill={'#ffffff'} />
        </Rect>
      ))}
      <Line
        points={[
          [-550, -315],
          [-550, -250],
          [0, -250],
          [550, -250],
          [550, -315],
        ]}
        stroke={'#abb6c4'}
        lineWidth={3}
      />
      <Rect y={-235} width={515} height={90} radius={45} fill={'#1d293f'}>
        <Txt
          text={'PROJECTS & TECHNICAL EXPERIENCE'}
          fontFamily={'Arial'}
          fontWeight={700}
          fontSize={25}
          fill={'#ffffff'}
        />
      </Rect>
      <Txt
        ref={counter}
        x={790}
        y={-430}
        text={'01 / 12'}
        fontFamily={'Arial'}
        fontSize={21}
        fill={'#7b8799'}
      />
      <Rect y={375} width={1800} height={120} fill={'#1d293f'}>
        <Txt
          ref={caption}
          text={''}
          width={1580}
          textAlign={'center'}
          textWrap={true}
          fontFamily={'Arial'}
          fontSize={35}
          lineHeight={45}
          fontWeight={700}
          fill={'#ffffff'}
        />
      </Rect>
    </>,
  );
  const boxes = cards.map((card, i) => {
    const ref = createRef<Rect>();
    const col = i < 3 ? 0 : i < 6 ? 1 : 2;
    const row = i < 3 ? i : i < 6 ? i - 3 : i - 6;
    view.add(
      <Rect
        ref={ref}
        opacity={0}
        x={(col - 1) * 550}
        y={-90 + row * 82}
        width={505}
        height={72}
        radius={15}
        fill={['#ecf3ff', '#edf7f0', '#fff4ea'][col]}
      >
        <Txt
          x={-225}
          y={-15}
          text={card[0]}
          fontFamily={'Arial'}
          fontSize={22}
          fontWeight={700}
          fill={palette[col]}
          textAlign={'left'}
          offsetX={-1}
        />
        <Txt
          x={-225}
          y={14}
          text={card[1]}
          fontFamily={'Arial'}
          fontSize={19}
          fill={'#35445b'}
          textAlign={'left'}
          offsetX={-1}
        />
      </Rect>,
    );
    return ref;
  });
  for (let i = 0; i < data.length; i++) {
    caption().text(data[i].text);
    counter().text(`${String(i + 1).padStart(2, '0')} / 12`);
    if (i > 0) yield* all(boxes[i - 1]().opacity(1, 0.25));
    yield* waitFor(data[i].duration + 0.5 - (i > 0 ? 0.25 : 0));
  }
  yield* waitFor(0.7);
});
