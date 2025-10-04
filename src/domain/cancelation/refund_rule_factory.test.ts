import { RefundRuleFactory } from "./refund_rule_factory";
import { FullRefund } from "./full_refund";
import { PartialRefund } from "./partial_refund";
import { NoRefund } from "./no_refund copy";

describe("RefundRuleFactory", () => {
  it("deve retornar FullRefund quando a reserva for cancelada com mais de 7 dias de antecedência", () => {
    const refundRule = RefundRuleFactory.getRefundRule(8);

    expect(refundRule).toBeInstanceOf(FullRefund);
    expect(refundRule.calculateRefund(1000)).toBe(0);
  });

  it("deve retornar PartialRefund quando a reserva for cancelada entre 1 e 7 dias de antecedência", () => {
    const refundRule1 = RefundRuleFactory.getRefundRule(7);
    expect(refundRule1).toBeInstanceOf(PartialRefund);
    expect(refundRule1.calculateRefund(1000)).toBe(500);

    const refundRule2 = RefundRuleFactory.getRefundRule(1);
    expect(refundRule2).toBeInstanceOf(PartialRefund);
    expect(refundRule2.calculateRefund(1000)).toBe(500);

    const refundRule3 = RefundRuleFactory.getRefundRule(4);
    expect(refundRule3).toBeInstanceOf(PartialRefund);
    expect(refundRule3.calculateRefund(1000)).toBe(500);
  });

  it("deve retornar NoRefund quando a reserva for cancelada com menos de 1 dia de antecedência", () => {
    const refundRule1 = RefundRuleFactory.getRefundRule(0);
    expect(refundRule1).toBeInstanceOf(NoRefund);
    expect(refundRule1.calculateRefund(1000)).toBe(1000);

    const refundRule2 = RefundRuleFactory.getRefundRule(-1);
    expect(refundRule2).toBeInstanceOf(NoRefund);
    expect(refundRule2.calculateRefund(1000)).toBe(1000);
  });
});
