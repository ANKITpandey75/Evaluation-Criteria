function OpeningCeremony(callback) {
  console.log("Let the games begin");

  const score = {
    red: 0,
    blue: 0,
    green: 0,
    yellow: 0,
  };

  setTimeout(function () {
    callback(score);
  }, 1000);
}

function Race100M(score, callback) {
  console.log("Previous score:", score);

  setTimeout(function () {
    const raceTimes = {
      red: Math.floor(Math.random() * 6) + 10,
      blue: Math.floor(Math.random() * 6) + 10,
      green: Math.floor(Math.random() * 6) + 10,
      yellow: Math.floor(Math.random() * 6) + 10,
    };

    const sortedColors = Object.keys(raceTimes).sort(function (a, b) {
      return raceTimes[a] - raceTimes[b];
    });

    score[sortedColors[0]] += 50;
    score[sortedColors[1]] += 25;

    console.log("100M race times:", raceTimes);
    console.log("Updated score after Race100M:", score);

    callback(score);
  }, 3000);
}

function LongJump(score, callback) {
  console.log("Previous score:", score);

  setTimeout(function () {
    const colors = ["red", "blue", "green", "yellow"];
    const winningColor = colors[Math.floor(Math.random() * colors.length)];

    score[winningColor] += 150;

    console.log(`${winningColor} won the Long Jump.`);
    console.log("Updated score after LongJump:", score);

    callback(score);
  }, 2000);
}

function HighJump(score, callback) {
  console.log("Previous score:", score);

  const winningColor = prompt("What color secured the highest jump?");

  if (winningColor && score.hasOwnProperty(winningColor.toLowerCase())) {
    score[winningColor.toLowerCase()] += 100;
    console.log(`${winningColor.toLowerCase()} won the High Jump.`);
  } else {
    console.log("Event was cancelled.");
  }

  console.log("Updated score after HighJump:", score);
  callback(score);
}

function AwardCeremony(score) {
  console.log("Final score:", score);

  const sortedScores = Object.entries(score).sort(function (a, b) {
    return b[1] - a[1];
  });

  console.log(`${sortedScores[0][0]} came first with ${sortedScores[0][1]} points.`);
  console.log(`${sortedScores[1][0]} came second with ${sortedScores[1][1]} points.`);
  console.log(`${sortedScores[2][0]} came third with ${sortedScores[2][1]} points.`);
}

OpeningCeremony(function (score) {
  Race100M(score, function (score) {
    LongJump(score, function (score) {
      HighJump(score, function (score) {
        AwardCeremony(score);
      });
    });
  });
});