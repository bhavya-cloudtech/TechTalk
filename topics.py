import random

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


def get_category_choice(technical_topics):

    print ("Select a category for the impromptu tech talk:")
    for number, category in enumerate(technical_topics, start=1):
        print(number, category.title())

    while True:
        try:
            category_choice = int(input("Select a category by entering the corresponding number: "))
            if 1 <= category_choice <= len(technical_topics):
                selected_category = list(technical_topics)[category_choice - 1]
                return selected_category
            else:
                print(f"Please enter a number between 1 and {len(technical_topics)}.")
        except ValueError:
            print("Invalid input. Please enter a valid integer.")


