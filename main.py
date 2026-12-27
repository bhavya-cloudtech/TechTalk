import random

app_name ="Welcome to TechTalk!"
tagline = "Know it. Explain it. Master it."
research_time = 10
speaking_time = 2
category = "DevOps"
difficulty_level = "Beginner"
topics = ["What is Docker?",
          "What is Kubernetes?",
          "What is CI/CD?",
          "What is GitOps?",
          "What is Infrastructure as Code?"]

topics.append("What is Observability?")
topics.append("What is Chaos Engineering?")
topics.append("What is Serverless Architecture?")
topics.append("What is Microservices Architecture?")
topics.append("What is Continuous Monitoring?")

print(app_name)
print(tagline)
print(f"Research Time: {research_time} minutes")
print(f"Speaking Time: {speaking_time} minutes")
print(f"Category: {category}")
print(f"Difficulty Level: {difficulty_level}")

# Generating random topic for impromtu tech talk
selected_topic = random.choice(topics) 

print("-------------------------")
print(f"Selected Topic: {selected_topic}")
print("-------------------------")
