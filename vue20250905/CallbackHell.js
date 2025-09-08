function wakeUp(callback) {
  setTimeout(() => {
    console.log('1.일어났다');
    callback();
  }, 1000);
}

function brushTeeth(callback) {
  setTimeout(() => {
    console.log('2. 이를 닦았다');
    callback();
  }, 1000);
}

function eatBreakfast(callback) {
  setTimeout(() => {
    console.log('3. 아침을 드심');
    callback();
  }, 1000);
}

function goToWork(callback) {
  setTimeout(() => {
    console.log('4. 출근티비');
  }, 1000);
}
wakeUp(() => {
  brushTeeth(() => {
    eatBreakfast(() => {
      goToWork();
    });
  });
});
