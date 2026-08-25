import Button from "./ui/Button";

const ContactButton = ({ className = "" }) => (
  <Button to="/contact" variant="link" className={className}>
    Contact Us
  </Button>
);

export default ContactButton;
