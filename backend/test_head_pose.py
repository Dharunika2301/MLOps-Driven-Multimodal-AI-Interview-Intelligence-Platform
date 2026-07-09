from head_pose import get_head_pose

video_path = r"C:\Users\dharu\OneDrive\Pictures\Camera Roll\WIN_20260527_23_14_18_Pro.mp4"

result = get_head_pose(video_path)

print("Head Pose =", result)