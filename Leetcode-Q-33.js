/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    for(let ind in nums)
    if(nums[ind]===target){
        return Math.floor(ind)
    }
    return -1
};

