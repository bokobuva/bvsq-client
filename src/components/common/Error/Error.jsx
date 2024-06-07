import { Text } from "@chakra-ui/react";
import ArmyHeading from "../ArmyHeading/ArmyHeading";
import Section from "../Section/Section";
import ThemeContainer from "../ThemeContainer/ThemeContainer";

const STYLES = {
    title: {
        margin: '16px 0 8px 0',
        fontSize: 42,
        lineHeight: '46px',
        color: 'main.armyGreen',
        marginBottom: '48px',
        '@media (max-width: 768px)': {
            maxWidth: '325px',
            margin: '8px auto',
            fontSize: 34,
            lineHeight: '36px'
        }
    }
}

const ErrorComponent = () => {
    return (
        <Section>
            <ThemeContainer>
                <ArmyHeading sx={STYLES.title}>Opps! There was an error...</ArmyHeading>
                <Text>Try refreshing the page, if the problem persists, try contacting the admin.</Text>
            </ThemeContainer>
        </Section>
    );
}

export default ErrorComponent;