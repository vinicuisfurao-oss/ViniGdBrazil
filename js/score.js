/**
 * Numbers of decimal digits to round to
 */
const scale = 3;

/**
 * Calculate the score awarded when having a certain percentage on a list level
 * @param {Number} rank Position on the list
 * @param {Number} percent Percentage of completion
 * @param {Number} minPercent Minimum percentage required
 * @returns {Number}
 */
export function score(rank, percent, minPercent) {
    if (rank > 150) {
        return 0;
    }
    if (rank > 75 && percent < 100) {
        return 0;
    }

    let points;
    if (rank <= 3) {
        points = -18.2899079915 * rank + 368.2899079915;
    } else if (rank <= 20) {
        points = (326.1 * Math.exp(-0.0871 * rank) + 51.09) * 1.037117142;
    } else if (rank <= 35) {
        points =
            ((250 - 83.389) * Math.pow(1.0099685, 2 - rank) - 31.152) *
            1.0371139743;
    } else if (rank <= 55) {
        points =
            (212.61 * Math.pow(1.036, 1 - rank) + 25.071) * 1.0371139743;
    } else {
        points = (185.7 * Math.exp(-0.02715 * rank) + 14.84) * 1.039035131;
    }

    if (percent === 100) {
        return round(points);
    }
    if (percent < minPercent) {
        return 0;
    }

    return round(
        (points *
            Math.pow(5, (percent - minPercent) / (100 - minPercent))) /
            10,
    );
}

export function round(num) {
    if (!('' + num).includes('e')) {
        return +(Math.round(num + 'e+' + scale) + 'e-' + scale);
    } else {
        var arr = ('' + num).split('e');
        var sig = '';
        if (+arr[1] + scale > 0) {
            sig = '+';
        }
        return +(
            Math.round(+arr[0] + 'e' + sig + (+arr[1] + scale)) +
            'e-' +
            scale
        );
    }
}
