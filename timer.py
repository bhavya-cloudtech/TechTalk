import time

def countdown_timer(seconds):

    # Countdown timer loop
    for number in range(seconds, 0, -1):
        mins, secs = divmod(number, 60)
        print(f"{mins:02d} : {secs:02d}", end="\r", flush=True)
        time.sleep(1)
    print("00 : 00")
    print("Time's up!")
