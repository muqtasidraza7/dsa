"""
Contains Duplicate
https://neetcode.io/problems/duplicate-integer
Idea: The problem was to remove the duplicate as set already remove the duplicate and can also check if an item is already present so that's why i used it. I also used nested loop it contained the right solution but was not efficient
"""


def has_duplicate(nums):
    # your solution here
    new_num = set()
    for num in nums:
        if num in new_num:
            return True
        new_num.add(num)
    return False


# Self-checks: "assert" means "this must be true, or stop with an error"
assert has_duplicate([3, 7, 1, 3]) is True
assert has_duplicate([1, 2, 3]) is False
assert has_duplicate([]) is False
print("all tests passed")