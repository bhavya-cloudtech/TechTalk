import timer
import topics

RESEARCH_DURATION = 10 * 60  
SPEAKING_DURATION = 1 * 60 

def main():

    #Introduction to App and welcome message
    print("Welcome to TechTalk!")
    print("Know it. Explain it. Master it.")

    while True:

        # Generating random topic for impromtu tech talk
        selected_topic = topics.select_random_topic(topics.all_topics)

        print("-------------------------")
        print("Your topic:", selected_topic)
        print("-------------------------")

        print(f"Research Time: {divmod(RESEARCH_DURATION, 60)[0]} minutes")
        print(f"Speaking Time: {divmod(SPEAKING_DURATION, 60)[0]} minutes")

        print("Research Timer Started!")
        timer.countdown_timer(RESEARCH_DURATION)

        print("\nTake a moment to organize your thoughts.")
        input("Press Enter when you are ready to speak...")

        print("Speaking Timer Started!")
        timer.countdown_timer(SPEAKING_DURATION)

        print("Practice session Completed!")

        while True:
            user_input = input("1. Practice Again\n2. Exit\nEnter your choice: ")

            if user_input == "1":
                break
            elif user_input == "2":
                print("Thank you for practicing with TechTalk!\nSee you next time.")
                return 
            else: print("Invalid choice. Please try again")



if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nPractice session interrupted.")
        print("Thank you for practicing with TechTalk!")
        print("See you next time.")
    