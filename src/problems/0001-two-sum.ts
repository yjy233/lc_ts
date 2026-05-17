

function twoSum(nums: number[], target: number): number[] {
    let helper = new Map<number, number>();
    
    for(let i=0;i<nums.length;i++) {
      const rest = target - nums[i];
      if (helper.get(rest) !== undefined) {
        return [i, helper.get(rest)] as number[];
      }

      helper.set(nums[i], i);
    } 
    return [];
};