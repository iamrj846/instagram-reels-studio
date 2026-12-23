import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY } from "../../components/Motion";
import {
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

/**
 * Scene 3 (506 -> 1092f): All-Photorealistic Center-Zone Sequence (NO toy coin, NO toy cylinders, NO bottom box).
 * - Phase 1 (0..210f): Airport Samosa backdrop (`₹300 SAMOSA` vs `₹2 BUFFET?`) stacked strictly inside Center Zone
 * - Phase 2 (210..340f): Macro Photorealistic `₹2` NFC Scanner still (`s2-coin-nfc-macro.jpg`) + laser scan sweep + `CARD VALIDATION TEST`
 * - Phase 3 (340..586f): Dark Vault Invoice still (`s2-bank-invoice-still.jpg`) + centered Lounge->Bank flow + giant box-free `₹800-₹1,500` & `₹3,000` reveals!
 */
export const Scene3SamosaBankBill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coinStart = 210;
  const pipeStart = 340;
  const intlPunchFrame = 532;

  const isPhase1 = frame < coinStart;
  const isPhase2 = frame >= coinStart && frame < pipeStart;
  const isPhase3 = frame >= pipeStart;

  const samosaEnter = spring({ frame: frame - 8, fps, config: SPRING_BOUNCY });
  const buffetEnter = spring({ frame: frame - 118, fps, config: SPRING_BOUNCY });
  const coinEnter = spring({
    frame: frame - coinStart,
    fps,
    config: SPRING_BOUNCY,
  });

  const billBeamProgress = interpolate(
    frame,
    [pipeStart + 6, pipeStart + 42],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const domInvoiceEnter = spring({
    frame: frame - (pipeStart + 36),
    fps,
    config: SPRING_BOUNCY,
  });
  const intlInvoiceEnter = spring({
    frame: frame - intlPunchFrame,
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.7 },
  });

  const intlZoom = interpolate(
    frame,
    [intlPunchFrame - 6, intlPunchFrame + 16, 586],
    [1.0, 1.09, 1.11],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Moving cyan laser scan line across macro ₹2 coin
  const scanLineY = interpolate(
    (frame - coinStart) % 48,
    [0, 24, 48],
    [1320, 2240, 1320],
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.pureBlack,
        overflow: "hidden",
        transform: `scale(${isPhase3 ? intlZoom.toFixed(4) : "1"})`,
      }}
    >
      {/* PHASE 1 (0..210f): Airport Samosa vs VIP Buffet in CENTER ZONE */}
      {isPhase1 ? (
        <AbsoluteFill>
          <Video7PhotoBackdrop
            assetPath="images/video7/s2-01-airport-samosa.jpg"
            opacity={0.78}
            startScale={1.0}
            endScale={1.08}
            durationFrames={215}
          />
          <Video7AmbientParticles color="#F59E0B" count={18} />

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 940,
              paddingBottom: 1080,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 64,
              }}
            >
              {/* Top Center: 1 AIRPORT SAMOSA = ₹300 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  transform: `scale(${interpolate(samosaEnter, [0, 1], [0.85, 1])})`,
                  opacity: samosaEnter,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FBBF24",
                    letterSpacing: "0.08em",
                    textShadow: "0 8px 28px rgba(0,0,0,0.95)",
                  }}
                >
                  1 AIRPORT SAMOSA
                </span>
                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 220,
                    fontWeight: 800,
                    lineHeight: 0.95,
                    color: "#FFFFFF",
                    textShadow: "0 20px 60px rgba(0,0,0,0.95)",
                  }}
                >
                  ₹300
                </span>
              </div>

              {/* Lower-Center (well above Instagram bottom): UNLIMITED BUFFET = ₹2 ? */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  transform: `scale(${interpolate(buffetEnter, [0, 1], [0.85, 1])})`,
                  opacity: buffetEnter,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 52,
                    fontWeight: 800,
                    color: "#34D399",
                    letterSpacing: "0.08em",
                    textShadow: "0 8px 28px rgba(0,0,0,0.95)",
                  }}
                >
                  UNLIMITED BUFFET
                </span>
                <div
                  style={{
                    padding: "24px 72px",
                    borderRadius: 42,
                    backgroundColor: "rgba(10, 28, 20, 0.9)",
                    border: "5px solid #10B981",
                    boxShadow: "0 0 85px rgba(16, 185, 129, 0.45)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 172,
                      fontWeight: 800,
                      color: "#10B981",
                      lineHeight: 1.0,
                    }}
                  >
                    ₹2 ?
                  </span>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}

      {/* PHASE 2 (210..340f): Macro Photorealistic ₹2 Coin + NFC Laser Scan */}
      {isPhase2 ? (
        <AbsoluteFill>
          <Video7PhotoBackdrop
            assetPath="images/video7/s2-coin-nfc-macro.jpg"
            opacity={0.86}
            startScale={1.0}
            endScale={1.07}
            durationFrames={140}
          />
          <Video7AmbientParticles color="#06B6D4" count={20} />

          {/* Sweeping cyan laser beam */}
          <div
            style={{
              position: "absolute",
              left: 260,
              right: 260,
              top: scanLineY,
              height: 6,
              borderRadius: 99,
              background:
                "linear-gradient(90deg, transparent 0%, #38BDF8 50%, transparent 100%)",
              boxShadow: "0 0 40px #06B6D4",
              pointerEvents: "none",
            }}
          />

          <AbsoluteFill
            style={{
              justifyContent: "flex-start",
              alignItems: "center",
              paddingTop: 1020,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                opacity: coinEnter,
                transform: `scale(${interpolate(coinEnter, [0, 1], [0.9, 1])})`,
              }}
            >
              <div
                style={{
                  padding: "24px 64px",
                  borderRadius: 999,
                  backgroundColor: "rgba(4, 22, 32, 0.9)",
                  border: "4px solid #06B6D4",
                  boxShadow: "0 0 75px rgba(6, 182, 212, 0.45)",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: "#38BDF8",
                  }}
                >
                  CARD VALIDATION TEST
                </span>
              </div>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 56,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  textShadow: "0 10px 30px rgba(0,0,0,0.95)",
                }}
              >
                NOT A LOUNGE FEE
              </span>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}

      {/* PHASE 3 (340..586f): Dark Vault Invoice Backdrop + Center-Zone Box-Free Bank Bills */}
      {isPhase3 ? (
        <AbsoluteFill>
          <Video7PhotoBackdrop
            assetPath="images/video7/s2-bank-invoice-still.jpg"
            opacity={0.7}
            startScale={1.0}
            endScale={1.08}
            durationFrames={250}
            tintOverlay="rgba(255, 59, 48, 0.14)"
          />
          <Video7AmbientParticles color="#FF3B30" count={18} />

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 940,
              paddingBottom: 1080,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 64,
              }}
            >
              {/* Crisp Centered Pipeline Well Clear of Edges */}
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 28,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <svg width={88} height={88} viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 17H21M5 17C5 12.5 8 9 12 9C16 9 19 12.5 19 17M12 6V9M10 6H14"
                      stroke="#FBBF24"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 48,
                      fontWeight: 800,
                      color: "#FBBF24",
                    }}
                  >
                    LOUNGE
                  </span>
                </div>

                <div
                  style={{
                    flex: 1,
                    height: 20,
                    borderRadius: 99,
                    backgroundColor: "rgba(255,255,255,0.14)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${billBeamProgress * 100}%`,
                      height: "100%",
                      borderRadius: 99,
                      background: "linear-gradient(90deg, #F59E0B 0%, #FF3B30 100%)",
                      boxShadow: "0 0 42px #FF3B30",
                    }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <svg width={88} height={88} viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 10H21L12 4L3 10ZM5 10V18M10 10V18M14 10V18M19 10V18M3 20H21"
                      stroke="#FF3B30"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 48,
                      fontWeight: 800,
                      color: "#FCA5A5",
                    }}
                  >
                    BANK
                  </span>
                </div>
              </div>

              {/* Box-Free Kinetic Bank Invoices Centered Cleanly */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  transform: `scale(${interpolate(domInvoiceEnter, [0, 1], [0.85, 1])})`,
                  opacity: domInvoiceEnter,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 52,
                    fontWeight: 800,
                    color: "#D1D5DB",
                    textShadow: "0 8px 28px rgba(0,0,0,0.95)",
                  }}
                >
                  DOMESTIC BILL / SWIPE
                </span>
                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 156,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 1.0,
                    textShadow: "0 16px 50px rgba(0,0,0,0.95)",
                  }}
                >
                  ₹800 – ₹1,500
                </span>
              </div>

              {frame >= intlPunchFrame - 6 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    transform: `scale(${interpolate(intlInvoiceEnter, [0, 1], [1.24, 1])})`,
                    opacity: Math.min(1, intlInvoiceEnter * 1.4),
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 54,
                      fontWeight: 800,
                      color: "#FCA5A5",
                      textShadow: "0 8px 28px rgba(0,0,0,0.95)",
                    }}
                  >
                    INTERNATIONAL LOUNGE
                  </span>
                  <span
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 204,
                      fontWeight: 800,
                      color: "#FF3B30",
                      lineHeight: 0.96,
                      textShadow: "0 0 80px rgba(255,59,48,0.65)",
                    }}
                  >
                    ₹3,000
                  </span>
                </div>
              ) : null}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
