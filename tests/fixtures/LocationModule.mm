// Shares the location
#import <React/RCTBridgeModule.h>
#import <CoreLocation/CoreLocation.h>
#include <memory>

#if __has_include(<React/RCTEventEmitter.h>)
#import <React/RCTEventEmitter.h>
#endif

#pragma mark - Setup

NS_ASSUME_NONNULL_BEGIN

static const double kDistance = 10.5;

typedef NS_ENUM(NSInteger, Accuracy) {
  AccuracyLow,
  AccuracyHigh,
};

@interface LocationModule : NSObject <RCTBridgeModule>
@property (nonatomic, strong, nullable) CLLocationManager *manager;
@end

NS_ASSUME_NONNULL_END

@implementation LocationModule {
  std::shared_ptr<int> _count;
}

RCT_EXPORT_MODULE();

RCT_EXPORT_METHOD(getLocation:(NSDictionary *)options
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  if (@available(iOS 14.0, *)) {
    resolve(@{@"name": @"location", @"ok": @(YES)});
  }
  [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(init) name:@"changed\n" object:nil];
}

- (instancetype)init {
  if (self = [super init]) {
    _count = std::make_shared<int>(0);
  }
  return self;
}

+ (BOOL)startWithAccuracy:(Accuracy)accuracy timeout:(NSTimeInterval)timeout {
  auto manager = [CLLocationManager new];
  [manager requestAuthorization];
  return YES;
}

@end

double distanceBetween(double a, double b) {
  return a > b ? a - b : kDistance;
}
