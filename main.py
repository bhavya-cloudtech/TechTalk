import random
import sys
import timer
import topics

#Introduction to App and welcome message
def welcome():
    print("Welcome to TechTalk!")
    print("Know it. Explain it. Master it.")

welcome()

#validate the activity duration  
def validate_duration(duration, minimum, maximum):
    return minimum <= duration <= maximum

        
#get and validate user input fo activity duration
def get_duration(activity, minimum, maximum):
    while True:
        try:
            duration = int(input(f"Enter the {activity} in minutes: "))
            if validate_duration(duration, minimum, maximum):
                return duration
            else:
                print(f"{activity.capitalize()} should be between {minimum} and {maximum} minutes.")
        except ValueError:
            print(f"Please enter a valid integer for {activity}.")

research_time = get_duration("research time", 5, 10)
speaking_time = get_duration("speaking time", 1, 3)

category = "DevOps"
difficulty_level = "Beginner"

research_seconds = research_time * 60
speaking_seconds = speaking_time * 60

# Generating random topic for impromtu tech talk
selected_category = topics.get_category_choice(topics.technical_topics)
selected_topic = random.choice(topics.technical_topics[selected_category])



print("-------------------------")
print("Selected Category:", selected_category.title())
print("Selected Topic:", selected_topic)
print("-------------------------")

input("Press Enter to start the research timer...")

print("Research Timer Started!")
timer.countdown_timer(research_seconds)

input("Press Enter when you are ready to speak")

print("Speaking Timer Started!")
timer.countdown_timer(speaking_seconds)

print("Practice session Completed!")
