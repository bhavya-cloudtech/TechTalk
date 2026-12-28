import random
import json
from pathlib import Path

technical_topics = {
    "linux": [
        "How do Linux file permissions work, and what is the difference between chmod, chown and chgrp?",
        "What is an inode in Linux, and how does it relate to hard links and soft links?",
        "What is a process in Linux, and how would you identify and troubleshoot a process consuming excessive CPU or memory?"
    ],
    "networking": [
        "What is DNS, and what happens behind the scenes when you enter a website URL into your browser?",
        "What is the difference between TCP and UDP, and how does the TCP three-way handshake work?",
        "What is subnetting, and why is it important in network design?"
    ],
    "cloud computing (AWS)": [
        "What is Amazon S3, and how does object storage differ from block storage?",
        "What is Amazon EC2, and how would you securely access an EC2 instance?",
        "How do IAM, VPC and security groups work together to secure AWS infrastructure?"
    ],
    "devops": [
        "What is Docker, and how are containers different from virtual machines?",
        "What is Kubernetes, and how does it handle container orchestration, scaling and self-healing?",
        "What is a CI/CD pipeline, and how can Terraform be integrated into it for infrastructure provisioning?"
    ],
    "security": [
        "What is encryption, and what is the difference between symmetric and asymmetric encryption?",
        "What is Zero Trust Architecture, and how does it differ from traditional network security?",
        "What is a firewall, and what is the difference between stateful and stateless firewalls?"
    ]
}

# Find topics.json in the same folder as this file
BASE_DIR = Path(__file__).resolve().parent
JSON_PATH = BASE_DIR / "topics.json"

# Load technical questions from the JSON file
def load_topics():
    try:
        with open(JSON_PATH, "r", encoding="utf-8") as file:
            return json.load(file)
    except FileNotFoundError:
        raise SystemExit("Error: topics.json file not found.")

    except json.JSONDecodeError:
        raise SystemExit("Error: Invalid JSON format in topics.json.")


technical_topics = load_topics()


# Flatten the categorized questions into a single list
def get_all_topics(technical_topics):
    all_topics = []
    for questions in technical_topics.values():
        all_topics.extend(questions)
    return all_topics



all_topics = get_all_topics(technical_topics)
if not all_topics:
    raise SystemExit("Error: No technical questions available.")


# Select a random question and handle user choices
def select_random_topic(all_topics):
    previous_topic = None
    while True:
        selected_topic = random.choice(all_topics)

        if len(all_topics) > 1 and selected_topic == previous_topic: continue
        previous_topic = selected_topic

        print(selected_topic)

        user_input = input("1. Accept the topic\n2. Spin again\nEnter your choice: ")
        
        while user_input not in ["1", "2"]:
            user_input = input("Invalid input. Please enter 1 or 2. ")

        if user_input == "1":
            return selected_topic 




