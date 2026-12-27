import timer
import topics

#Introduction to App and welcome message
def welcome():
    print("Welcome to TechTalk!")
    print("Know it. Explain it. Master it.")

welcome()

RESEARCH_DURATION = 10 * 60
SPEAKING_DURATION = 1 * 60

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
