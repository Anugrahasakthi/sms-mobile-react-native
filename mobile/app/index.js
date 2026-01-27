import { Redirect } from "expo-router";

export default function Index() {
  // Entry point → always go to login first
  return <Redirect href="/login" />;
}
