function wakeUp() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('1. 일어났다');
      resolve();
    }, 1000);
  });
}

function brushTeeth() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('2. 이 닦음');
      resolve();
    }, 1000);
  });
}

function eatBreakfast() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('3. 아침 먹');
      resolve();
    }, 1000);
  });
}

function goToWork() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('4. 출근');
      resolve();
    }, 1000);
  });
}

async function startDay() {
  await wakeUp();
  await brushTeeth();
  await eatBreakfast();
  await goToWork();
}

startDay();
