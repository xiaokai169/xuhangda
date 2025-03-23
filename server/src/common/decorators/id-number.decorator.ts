// src/common/decorators/id-number.decorator.ts
import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments
} from 'class-validator';

export function IdNumberValidator(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isValidIdNumber',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: string, args: ValidationArguments) {
          // 基础格式验证
          if (!/^\d{17}[\dXx]$/.test(value)) return false;

          // 校验码验证
          const weights = [7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2];
          const checkCodes = ['1','0','X','9','8','7','6','5','4','3','2'];

          const sum = value
            .substring(0, 17)
            .split('')
            .reduce((acc, digit, index) =>
              acc + parseInt(digit, 10) * weights[index], 0);

          return value[17].toUpperCase() === checkCodes[sum % 11];
        },
        defaultMessage(args: ValidationArguments) {
          return '身份证号码格式或校验码不正确';
        }
      }
    });
  };
}