import React from "react";
import { CreditCard, ShoppingCart, Smartphone, Tv } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { Video6PhotoBackdrop } from "./Video6Visuals";

const EMI_ITEMS = [
  { label: "iPHONE & GADGETS", Icon: Smartphone, enterFrame: 108, highlight: false },
  { label: "SMART TV & APPLIANCES", Icon: Tv, enterFrame: 136, highlight: false },
  { label: "RASHAN & GROCERIES", Icon: ShoppingCart, enterFrame: 175, highlight: true },
];

const BANK_ROULETTE = [
  { bank: "SBI CARD", offer: "10% OFF", color: "#3B82F6", start: 263, end: 365 },
  { bank: "HDFC CARD", offer: "10% OFF", color: "#FF3B30", start: 365, end: 435 },
  { bank: "ICICI CARD", offer: "10% OFF", color: "#F97316", start: 435, end: 644 },
];

/**
 * Scene 6 (2250..2886f, dur 644f): No-Cost EMI (Groceries to iPhones) + Amazon/Flipkart Rotating Bank Offers.
 */
export const Scene6EmiSaleRoulette: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 263 ? 1 : 2;
  const activeBankIdx = frame < 365 ? 0 : frame < 435 ? 1 : 2;
  const cardsStacked = activeBankIdx + 1;

  const trapPop = spring({
    frame: frame - 510,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/luxury-city.jpg"
        opacity={0.34}
        startScale={1.0}
        endScale={1.07}
        durationFrames={644}
      />

      <BlackExplainerScene
        paddingTop={1020}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(249, 115, 22, 0.2) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={phase === 1 ? "shocked" : "panic"}
            companionSide="right"
            dark
            accentColor="#F97316"
            scaleFactor={SCALE_4K}
            delayFrames={4}
          >
            <ArticleScreenshot
              outletName="MINT CONSUMER"
              outletInitials="MC"
              outletColor="#F97316"
              dateLabel="SALE & EMI TRAP"
              headlinePrefix="Now buying "
              highlightedPhrase="groceries on EMI"
              headlineSuffix=" & chasing bank sales"
              leadSnippet="Rotating SBI, HDFC & ICICI 10% deals push extra cards."
              sparklinePath="M6 44 L58 32 L114 22 L168 10"
              sparklineColor="#F97316"
              highlightColor="rgba(249, 115, 22, 0.34)"
              highlightDelayFrames={180}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        {/* PHASE 1: Checkout EMI Stacker (Phones + TVs + Rashan/Groceries) */}
        {phase === 1 ? (
          <DarkCard
            borderColor="rgba(249, 115, 22, 0.78)"
            bg="rgba(12, 10, 14, 0.93)"
            padding="52px 54px"
            style={{
              height: 1520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 42,
                fontWeight: 900,
                color: "#FB923C",
              }}
            >
              NO-COST EMI CHECKOUT TRAP
            </div>

            <div
              style={{
                flex: 1,
                marginTop: 28,
                marginBottom: 28,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              {EMI_ITEMS.map((item) => {
                const enter = spring({
                  frame: frame - item.enterFrame,
                  fps,
                  config: SPRING_SNAPPY,
                });
                const Icon = item.Icon;
                const lit = enter > 0.05;

                return (
                  <div
                    key={item.label}
                    style={{
                      flex: 1,
                      padding: "40px 46px",
                      borderRadius: 28,
                      backgroundColor: item.highlight
                        ? "rgba(255, 59, 48, 0.2)"
                        : "#141620",
                      border: `3.5px solid ${
                        item.highlight
                          ? "#FF3B30"
                          : lit
                            ? "rgba(249, 115, 22, 0.65)"
                            : "#262838"
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: lit ? 1 : 0.45,
                      transform: `scale(${lit ? interpolate(enter, [0, 1], [0.95, 1]).toFixed(3) : "0.95"})`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 26,
                      }}
                    >
                      <Icon
                        size={62}
                        color={item.highlight ? "#FF3B30" : "#F59E0B"}
                      />
                      <span
                        style={{
                          fontFamily: INTER_FONT,
                          fontSize: 56,
                          fontWeight: 900,
                          color: "#FFFFFF",
                        }}
                      >
                        {item.label}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 44,
                        fontWeight: 900,
                        color: item.highlight ? "#FF6961" : "#FBBF24",
                      }}
                    >
                      ON EMI
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "42px 46px",
                borderRadius: 28,
                backgroundColor: "rgba(249, 115, 22, 0.22)",
                border: "3.5px solid #F97316",
                textAlign: "center",
                fontFamily: INTER_FONT,
                fontSize: 60,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              EVERY BILL CONVERTED TO EMI ↓
            </div>
          </DarkCard>
        ) : null}

        {/* PHASE 2: Amazon / Flipkart Rotating Bank-Offer Roulette */}
        {phase === 2 ? (
          <DarkCard
            borderColor="rgba(59, 130, 246, 0.78)"
            bg="rgba(9, 11, 18, 0.94)"
            padding="52px 54px"
            style={{
              height: 1520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                AMAZON &amp; FLIPKART SALE
              </span>
              <span
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#34D399",
                }}
              >
                10% INSTANT OFF
              </span>
            </div>

            {/* 3 Rotating Bank Cards — Highlight Moves Live with Voiceover */}
            <div
              style={{
                flex: 1,
                marginTop: 28,
                marginBottom: 28,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              {BANK_ROULETTE.map((slot, idx) => {
                const isActive = idx === activeBankIdx;
                const isUnlocked = frame >= slot.start;
                return (
                  <div
                    key={slot.bank}
                    style={{
                      flex: 1,
                      padding: "40px 46px",
                      borderRadius: 28,
                      backgroundColor: isActive
                        ? "rgba(255, 255, 255, 0.08)"
                        : "#11131D",
                      border: `4px solid ${isActive ? slot.color : "#262838"}`,
                      boxShadow: isActive
                        ? `0 16px 48px ${slot.color}44`
                        : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: isUnlocked ? 1 : 0.4,
                      transform: `scale(${isActive ? "1.02" : "1"})`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 24,
                      }}
                    >
                      <CreditCard size={60} color={slot.color} />
                      <span
                        style={{
                          fontFamily: INTER_FONT,
                          fontSize: 64,
                          fontWeight: 900,
                          color: "#FFFFFF",
                        }}
                      >
                        {slot.bank}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 48,
                        fontWeight: 900,
                        color: isActive ? "#FFFFFF" : slot.color,
                      }}
                    >
                      {slot.offer}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom New-Card Trap Result */}
            <div
              style={{
                padding: "42px 46px",
                borderRadius: 28,
                backgroundColor: "rgba(255, 59, 48, 0.2)",
                border: "3.5px solid #FF3B30",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(trapPop, [0, 1], [0.95, 1]).toFixed(3)})`,
              }}
            >
              <span
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                NEW CARD EVERY SALE
              </span>
              <span
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FF3B30",
                }}
              >
                {cardsStacked}+ CARDS
              </span>
            </div>
          </DarkCard>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
