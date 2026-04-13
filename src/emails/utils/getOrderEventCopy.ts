interface OrderEventCopy {
  entityLabel: string;
  entityLabelLower: string;
  typeLabel: string;
  signupPhrase: string;
  yourEventGenitivePhrase: string;
}

export function getOrderEventCopy(eventType: string | null | undefined): OrderEventCopy {
  const normalized = (eventType || "").toLowerCase();
  const isRetreat = normalized === "retreat";

  if (isRetreat) {
    return {
      entityLabel: "Wyjazd",
      entityLabelLower: "wyjazd",
      typeLabel: "wyjazd",
      signupPhrase: "na wyjazd",
      yourEventGenitivePhrase: "Twojego wyjazdu",
    };
  }

  if (normalized === "workshop") {
    return {
      entityLabel: "Wydarzenie",
      entityLabelLower: "wydarzenie",
      typeLabel: "warsztat",
      signupPhrase: "na wydarzenie",
      yourEventGenitivePhrase: "Twojego wydarzenia",
    };
  }

  if (normalized === "class") {
    return {
      entityLabel: "Wydarzenie",
      entityLabelLower: "wydarzenie",
      typeLabel: "zajęcia",
      signupPhrase: "na wydarzenie",
      yourEventGenitivePhrase: "Twojego wydarzenia",
    };
  }

  return {
    entityLabel: "Wydarzenie",
    entityLabelLower: "wydarzenie",
    typeLabel: "wydarzenie",
    signupPhrase: "na wydarzenie",
    yourEventGenitivePhrase: "Twojego wydarzenia",
  };
}
