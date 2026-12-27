import random
import sys

app_name ="Welcome to TechTalk!"
tagline = "Know it. Explain it. Master it."
print(app_name)
print(tagline)


#checking if the research time is between 5 and 10 minutes
while True:
    try:
        research_time = int(input("Enter the research time in minutes: "))

        if research_time >= 5 and research_time <= 10:
            break
        else:
            print("Research time should be between 5 and 10 minutes.")
    except ValueError:
        print("Please enter a valid integer for research time.")

#checking if the speaking time is between 1 and 3 minutes
while True:
    try:
        speaking_time = int(input("Enter the speaking time in minutes: "))

        if speaking_time >= 1 and speaking_time <= 3:
            break
        else:
            print("Speaking time should be between 1 and 3 minutes.")
    except ValueError:
        print("Please enter a valid integer for speaking time.")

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
