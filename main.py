import random
import sys
import timer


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
topics = ["What is Docker?",
          "What is Kubernetes?",
          "What is CI/CD?",
          "What is GitOps?",
          "What is Infrastructure as Code?",
          "What is Observability?",
          "What is Microservices Architecture?",
          "What is Serverless Computing?",
          "What is Cloud Computing?",
          "What is DevSecOps?",
          "What is Continuous Integration?",
          "What is Continuous Delivery?",
          "What is Continuous Deployment?",
          "What is a Monolithic Architecture?"]

research_seconds = research_time * 60
speaking_seconds = speaking_time * 60


print(f"Research Time: {research_time} minutes")
print(f"Speaking Time: {speaking_time} minutes")
print(f"Research Time in Seconds: {research_seconds}")
print(f"Speaking Time in Seconds: {speaking_seconds}")
print(f"Category: {category}")
print(f"Difficulty Level: {difficulty_level}")

# Generating random topic for impromtu tech talk
selected_topic = random.choice(topics) 

print("-------------------------")
print(f"Selected Topic: {selected_topic}")
print("-------------------------")

input("Press Enter to start the research timer...")

print("Research Timer Started!")
timer.countdown_timer(research_seconds)

input("Press Enter when you are ready to speak")

print("Speaking Timer Started!")
timer.countdown_timer(speaking_seconds)

print("Practice session Completed!")
