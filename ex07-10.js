function bmi710() {
    let height = document.getElementById('height710').value;
    let weight = document.getElementById('weight710').value;

    let bmi = weight / (height / 100 * height / 100);

    alert('BMI=' + bmi);

    if (bmi < 18.5) {
        alert('低体重');
    } else {
        if (bmi < 25) {
            alert('普通');
        } else {
            alert('肥満');
        }
    }
}
